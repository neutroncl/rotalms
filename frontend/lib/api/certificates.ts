import { apiFetchAllPages } from './browser'
import { ENDPOINTS } from './endpoints'

export interface ApiPublicCertificate {
  id: number
  title: string
  description?: string
  picture?: string | null
}

export interface ApiIssuedCertificate {
  id: number
  certificate: ApiPublicCertificate
  user_name: string
  score: number | null
  verification_code: string
  issued_at: string
  pdf_url: string
}

export async function listMyCertificates(
  signal?: AbortSignal
): Promise<ApiIssuedCertificate[]> {
  const page = await apiFetchAllPages<ApiIssuedCertificate>(
    ENDPOINTS.CERTIFICATE.GET_MY_ISSUED_CERTIFICATES.path,
    { signal }
  )
  return page.results
}
