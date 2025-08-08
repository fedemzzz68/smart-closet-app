import { ReactNode } from 'react'
import { cn } from './Button'

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('rounded-xl border border-white/10 bg-white/5 p-4', className)}>{children}</div>
}

export function CardTitle({ children }: { children: ReactNode }) {
  return <h3 className="mb-2 text-lg font-semibold">{children}</h3>
}

export function CardDescription({ children }: { children: ReactNode }) {
  return <p className="text-sm text-white/70">{children}</p>
}