import type { NextRequest } from 'next/server'
import { proxyBackendRequest } from '@/lib/server/proxy'

function handler(request: NextRequest) {
  return proxyBackendRequest(request)
}

export {
  handler as GET,
  handler as POST,
  handler as PUT,
  handler as PATCH,
  handler as DELETE,
  handler as HEAD,
  handler as OPTIONS,
}
