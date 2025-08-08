import { ReactNode } from 'react'

export function Badge({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center rounded-full bg-white/10 px-2 py-0.5 text-xs text-white/90">{children}</span>
}