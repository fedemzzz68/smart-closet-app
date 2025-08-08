import type { OutfitProposal } from '@/types/outfit'
import { Card } from './ui/Card'
import { Badge } from './ui/Badge'

export function OutfitCard({ proposal }: { proposal: OutfitProposal }) {
  return (
    <Card>
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {proposal.items.map((id) => (
            <Badge key={id}>{id}</Badge>
          ))}
        </div>
        <div className="text-sm text-white/80">{proposal.rationale}</div>
        <div className="flex items-center justify-between text-sm text-white/60">
          <div>{proposal.colorTheory}</div>
          <div>Score: {Math.round(proposal.score)}</div>
        </div>
      </div>
    </Card>
  )
}