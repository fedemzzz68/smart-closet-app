'use client'

import { useEffect, useState } from 'react'
import { Card } from './ui/Card'

export function WeatherBanner() {
  const [weather, setWeather] = useState<{ tempC: number; precipitationMm: number; windMs: number } | null>(null)

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords
      const res = await fetch(`/api/weather?lat=${latitude}&lon=${longitude}`)
      const data = await res.json()
      setWeather(data)
    })
  }, [])

  if (!weather) return <Card>Detecting location…</Card>

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-white/70">Today</div>
          <div className="text-2xl font-semibold">{Math.round(weather.tempC)}°C</div>
        </div>
        <div className="text-right text-sm text-white/70">
          <div>Rain: {Math.round(weather.precipitationMm)} mm</div>
          <div>Wind: {Math.round(weather.windMs)} m/s</div>
        </div>
      </div>
    </Card>
  )
}