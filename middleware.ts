import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// No locale routing needed — English only
export function middleware(request: NextRequest) {
  return NextResponse.next()
}

export const config = {
  matcher: []
}
