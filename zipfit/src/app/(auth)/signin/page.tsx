'use client'

import { useState } from 'react'
import { auth, googleProvider } from '@/lib/firebase'
import { signInWithEmailAndPassword, signInWithPopup, createUserWithEmailAndPassword } from 'firebase/auth'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default function SignInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const signInEmail = async () => {
    setError(null)
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (e: any) {
      setError(e.message)
    }
  }
  const signUpEmail = async () => {
    setError(null)
    try {
      await createUserWithEmailAndPassword(auth, email, password)
    } catch (e: any) {
      setError(e.message)
    }
  }
  const signInGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider)
    } catch (e: any) {
      setError(e.message)
    }
  }

  return (
    <div className="mx-auto max-w-md space-y-6 py-10">
      <Link href="/" className="text-sm text-white/60 hover:text-white">← Back</Link>
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <div className="space-y-3">
        <input className="w-full rounded-md bg-white/5 p-2" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full rounded-md bg-white/5 p-2" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <div className="flex gap-2">
          <Button onClick={signInEmail}>Sign in</Button>
          <Button variant="secondary" onClick={signUpEmail}>Create account</Button>
        </div>
        <div>
          <Button variant="ghost" onClick={signInGoogle}>Continue with Google</Button>
        </div>
        {error && <p className="text-sm text-red-400">{error}</p>}
      </div>
    </div>
  )
}