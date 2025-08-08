import Link from 'next/link'
import type { ReactNode } from 'react'
import Image from 'next/image'

export const dynamic = 'force-dynamic'

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-charcoal text-offwhite">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-charcoal/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/logo.svg" alt="zipfit" width={100} height={28} priority />
          </Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/" className="hover:text-lime">Today</Link>
            <Link href="/wardrobe" className="hover:text-lime">Wardrobe</Link>
            <Link href="/stats" className="hover:text-lime">Stats</Link>
            <Link href="/settings" className="hover:text-lime">Settings</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
    </div>
  )
}