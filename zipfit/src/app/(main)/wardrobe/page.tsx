'use client'

import { WardrobeUploader } from '@/components/WardrobeUploader'
import { GarmentCard } from '@/components/GarmentCard'
import { useAuthState } from 'react-firebase-hooks/auth'
import { auth, db } from '@/lib/firebase'
import { collection, onSnapshot, query, where } from 'firebase/firestore'
import { useEffect, useMemo, useState } from 'react'
import type { Garment } from '@/types/garment'

export const dynamic = 'force-dynamic'

export default function WardrobePage() {
  const [user] = useAuthState(auth)
  const [garments, setGarments] = useState<Garment[]>([])
  const [category, setCategory] = useState<string>('all')

  useEffect(() => {
    if (!user) return
    const q = query(collection(db, 'garments'), where('ownerUid', '==', user.uid))
    const unsub = onSnapshot(q, (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })) as Garment[]
      setGarments(items)
    })
    return () => unsub()
  }, [user])

  const filtered = useMemo(
    () => (category === 'all' ? garments : garments.filter((g) => g.category === category)),
    [garments, category],
  )

  return (
    <div className="space-y-6">
      <WardrobeUploader />
      <div className="flex gap-2 text-sm">
        {['all', 'top', 'bottom', 'outer', 'shoes', 'accessory'].map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full px-3 py-1 ${category === c ? 'bg-lime text-charcoal' : 'bg-white/5'}`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((g) => (
          <GarmentCard key={g.id} garment={g} />
        ))}
      </div>
    </div>
  )
}