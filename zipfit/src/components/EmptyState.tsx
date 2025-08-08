import { ReactNode } from 'react'

export function EmptyState({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-white/10 p-8 text-center text-white/70">
      <div className="mb-2 font-medium text-white/80">{title}</div>
      {action}
    </div>
  )
}