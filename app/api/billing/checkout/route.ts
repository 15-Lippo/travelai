import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

export async function GET() {
  return new NextResponse('Subscription checkout is no longer available.', { status: 410 })
}
