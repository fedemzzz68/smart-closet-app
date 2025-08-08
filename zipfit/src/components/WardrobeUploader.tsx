'use client'

import { useState } from 'react'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { auth, db, storage } from '@/lib/firebase'
import { Button } from './ui/Button'

export function WardrobeUploader() {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('top')
  const [colorHex, setColorHex] = useState('#cccccc')
  const [image, setImage] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)

  const upload = async () => {
    const user = auth.currentUser
    if (!user || !image) return
    setLoading(true)
    try {
      const path = `users/${user.uid}/garments/${Date.now()}-${image.name}`
      const r = ref(storage, path)
      await uploadBytes(r, image)
      const url = await getDownloadURL(r)

      await addDoc(collection(db, 'garments'), {
        ownerUid: user.uid,
        name,
        category,
        colorHex,
        season: 'all',
        material: 'cotton',
        brand: '',
        occasions: [],
        imageURL: url,
        lastWornAt: null,
        wearsCount: 0,
        createdAt: serverTimestamp(),
      })

      setName('')
      setImage(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="mb-3 text-sm text-white/70">Add a garment</div>
      <div className="grid gap-3 md:grid-cols-2">
        <input className="w-full rounded-md bg-white/5 p-2" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <select className="w-full rounded-md bg-white/5 p-2" value={category} onChange={(e) => setCategory(e.target.value)}>
          {['top', 'bottom', 'outer', 'shoes', 'accessory'].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <div className="flex items-center gap-2">
          <input type="color" value={colorHex} onChange={(e) => setColorHex(e.target.value)} />
          <input className="w-full rounded-md bg-white/5 p-2" value={colorHex} onChange={(e) => setColorHex(e.target.value)} />
        </div>
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} className="w-full rounded-md bg-white/5 p-2" />
      </div>
      <div className="mt-3">
        <Button onClick={upload} disabled={loading || !auth.currentUser || !image}>
          {loading ? 'Uploading…' : 'Upload'}
        </Button>
      </div>
    </div>
  )
}