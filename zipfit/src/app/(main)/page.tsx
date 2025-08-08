'use client'

import { useEffect, useState } from 'react'
import { WeatherBanner } from '@/components/WeatherBanner'
import { OutfitCard } from '@/components/OutfitCard'
import { Button } from '@/components/ui/Button'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth, db } from '@/lib/firebase'
import { collection, addDoc, serverTimestamp, getDocs, query, where, orderBy, limit } from 'firebase/firestore'
import type { OutfitProposal } from '@/types/outfit'
import type { Garment } from '@/types/garment'
import { generateOutfitsLocally } from '@/lib/outfits'

export const dynamic = 'force-dynamic'

export default function TodayPage() {
  const [user] = useAuthState(auth)
  const [proposals, setProposals] = useState<OutfitProposal[]>([])
  const [loading, setLoading] = useState(false)
  const [weather, setWeather] = useState<{ temp: number; rain: number; wind: number } | null>(null)

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords
      const res = await fetch(`/api/weather?lat=${latitude}&lon=${longitude}`)
      const data = await res.json()
      setWeather({ temp: data.tempC, rain: data.precipitationMm, wind: data.windMs })
    })
  }, [])

  const handleGenerate = async () => {
    if (!user) return
    setLoading(true)
    try {
      const garmentsSnap = await getDocs(
        query(collection(db, 'garments'), where('ownerUid', '==', user.uid)),
      )
      const garments = garmentsSnap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })) as Garment[]

      const context = {
        tempC: weather?.temp ?? 20,
        precipitation: weather?.rain ?? 0,
        wind: weather?.wind ?? 0,
        event: 'daily',
        prefs: {},
      }

      const out = generateOutfitsLocally(garments, context)
      setProposals(out)

      if (out[0]) {
        await addDoc(collection(db, 'outfits'), {
          ownerUid: user.uid,
          items: out[0].items,
          weather: { temp: context.tempC, rain: context.precipitation, wind: context.wind },
          score: out[0].score,
          explanation: out[0].rationale,
          createdAt: serverTimestamp(),
        })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <WeatherBanner />
      <div className="flex items-center gap-3">
        <Button onClick={handleGenerate} disabled={!user || loading}>
          {loading ? 'Generating…' : 'Generate outfits'}
        </Button>
        {!user && <span className="text-sm text-white/60">Sign in to generate outfits</span>}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {proposals.map((p, idx) => (
          <OutfitCard key={idx} proposal={p} />
        ))}
      </div>
    </div>
  )
}