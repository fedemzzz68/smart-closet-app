import Image from 'next/image'
import type { Garment } from '@/types/garment'
import { Card } from './ui/Card'
import { ColorSwatch } from './ColorSwatch'

export function GarmentCard({ garment }: { garment: Garment }) {
  return (
    <Card>
      <div className="space-y-2">
        {garment.imageURL && (
          <div className="relative aspect-square overflow-hidden rounded-md bg-white/5">
            <Image src={garment.imageURL} alt={garment.name} fill className="object-cover" />
          </div>
        )}
        <div className="flex items-center justify-between">
          <div>
            <div className="font-medium">{garment.name}</div>
            <div className="text-xs text-white/60">{garment.brand || garment.category}</div>
          </div>
          <ColorSwatch color={garment.colorHex} />
        </div>
      </div>
    </Card>
  )
}