type Weather = { tempC: number; precipitationMm: number; windMs: number }

const memoryCache = new Map<string, { data: Weather; expiresAt: number }>()

export async function getWeather(lat: number, lon: number): Promise<Weather> {
  const key = `${lat.toFixed(3)},${lon.toFixed(3)}`
  const now = Date.now()
  const cached = memoryCache.get(key)
  if (cached && cached.expiresAt > now) return cached.data

  const apiKey = process.env.OPENWEATHER_API_KEY
  if (!apiKey) throw new Error('Missing OPENWEATHER_API_KEY')

  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
  const res = await fetch(url)
  const json = await res.json()

  const data: Weather = {
    tempC: json.main.temp,
    precipitationMm: json.rain?.['1h'] || 0,
    windMs: json.wind.speed,
  }

  memoryCache.set(key, { data, expiresAt: now + 30 * 60 * 1000 })
  return data
}