'use client'

import { useAuthState } from 'react-firebase-hooks/auth'
import { auth, db } from '@/lib/firebase'
import { collection, query, where, getDocs } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import type { Garment } from '@/types/garment'

export const dynamic = 'force-dynamic'

export default function StatsPage() {
  const [user] = useAuthState(auth)
  const [avgWears, setAvgWears] = useState<number>(0)

  useEffect(() => {
    if (!user) return
    ;(async () => {
      const snap = await getDocs(query(collection(db, 'garments'), where('ownerUid', '==', user.uid)))
      const items = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })) as Garment[]
      const avg = items.length ? items.reduce((a, g) => a + (g.wearsCount || 0), 0) / items.length : 0
      setAvgWears(Math.round(avg))
    })()
  }, [user])

  return (
    <div>
      <h1 className="mb-4 text-xl font-semibold">Stats</h1>
      <p className="text-white/80">Average wears per garment: {avgWears}</p>
    </div>
  )
}