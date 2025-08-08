'use client'

import { useAuthState } from 'react-firebase-hooks/auth'
import { auth, db, googleProvider } from '@/lib/firebase'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/Button'

export const dynamic = 'force-dynamic'

export default function SettingsPage() {
  const [user] = useAuthState(auth)
  const [palette, setPalette] = useState('neutral')
  const [dressCode, setDressCode] = useState('casual')
  const [tempMin, setTempMin] = useState(10)
  const [tempMax, setTempMax] = useState(28)

  useEffect(() => {
    if (!user) return
    ;(async () => {
      const ref = doc(db, 'users', user.uid)
      const snap = await getDoc(ref)
      const data = snap.data() as any
      if (data?.stylePrefs) {
        setPalette(data.stylePrefs.palette || 'neutral')
        setDressCode(data.stylePrefs.dressCode || 'casual')
        setTempMin(data.stylePrefs.tempMin ?? 10)
        setTempMax(data.stylePrefs.tempMax ?? 28)
      }
    })()
  }, [user])

  const save = async () => {
    if (!user) return
    await setDoc(
      doc(db, 'users', user.uid),
      {
        uid: user.uid,
        name: user.displayName || 'User',
        email: user.email,
        stylePrefs: { palette, dressCode, tempMin, tempMax },
        updatedAt: serverTimestamp(),
        createdAt: serverTimestamp(),
      },
      { merge: true },
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Settings</h1>
        <div className="flex gap-2">
          {!user ? (
            <Button onClick={() => import('firebase/auth').then(({ signInWithPopup }) => signInWithPopup(auth, googleProvider))}>Sign in</Button>
          ) : (
            <Button variant="secondary" onClick={() => import('firebase/auth').then(({ signOut }) => signOut(auth))}>Logout</Button>
          )}
        </div>
      </div>
      {user && (
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1">
            <span className="text-sm text-white/70">Palette</span>
            <select className="w-full rounded-md bg-white/5 p-2" value={palette} onChange={(e) => setPalette(e.target.value)}>
              <option value="neutral">Neutral</option>
              <option value="cool">Cool</option>
              <option value="warm">Warm</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-sm text-white/70">Dress code</span>
            <select className="w-full rounded-md bg-white/5 p-2" value={dressCode} onChange={(e) => setDressCode(e.target.value)}>
              <option value="casual">Casual</option>
              <option value="smart-casual">Smart casual</option>
              <option value="business">Business</option>
            </select>
          </label>
          <label className="space-y-1">
            <span className="text-sm text-white/70">Temp min (°C)</span>
            <input type="number" className="w-full rounded-md bg-white/5 p-2" value={tempMin} onChange={(e) => setTempMin(Number(e.target.value))} />
          </label>
          <label className="space-y-1">
            <span className="text-sm text-white/70">Temp max (°C)</span>
            <input type="number" className="w-full rounded-md bg-white/5 p-2" value={tempMax} onChange={(e) => setTempMax(Number(e.target.value))} />
          </label>
          <div>
            <Button onClick={save}>Save preferences</Button>
          </div>
        </div>
      )}
    </div>
  )
}