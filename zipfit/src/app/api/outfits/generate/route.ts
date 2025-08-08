import { NextResponse } from 'next/server'

export async function POST() {
  return NextResponse.json({ error: 'Not implemented on server. Use client-side generation.' }, { status: 501 })
}