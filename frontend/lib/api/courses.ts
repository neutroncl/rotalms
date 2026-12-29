import { apiFetch, apiFetchAllPages, type PaginatedResponse } from './browser'
import { ENDPOINTS } from './endpoints'

export interface ApiCategory {
  id: number
  title: string
  order?: number
  emoji?: string
}

export interface ApiCourse {
  title: string | null
  slug: string
  picture: string | null
  featured: boolean
  price: string
}

/** `"79.00"` → `"$79,00"` (matches the Figma price format). */
export function formatCoursePrice(price?: string | number | null): string | undefined {
  if (price === undefined || price === null || price === '') return undefined
  const numeric = typeof price === 'number' ? price : Number(price)
  if (Number.isNaN(numeric)) return undefined
  return `$${numeric.toFixed(2).replace('.', ',')}`
}

export async function listCourses(params?: {
  categoryId?: number
  pageSize?: number
  signal?: AbortSignal
}): Promise<PaginatedResponse<ApiCourse>> {
  const basePath = params?.categoryId
    ? ENDPOINTS.COURSE.GET_COURSES_BY_CATEGORY.path({ category_id: params.categoryId })
    : ENDPOINTS.COURSE.GET_ALL_COURSES.path
  const query = params?.pageSize ? `?page_size=${params.pageSize}` : ''
  return apiFetch<PaginatedResponse<ApiCourse>>(`${basePath}${query}`, {
    signal: params?.signal,
  })
}

export async function listAllCourses(pageSize = 50): Promise<ApiCourse[]> {
  const page = await apiFetchAllPages<ApiCourse>(
    `${ENDPOINTS.COURSE.GET_ALL_COURSES.path}?page_size=${pageSize}`
  )
  return page.results
}

export async function listCategories(): Promise<ApiCategory[]> {
  const page = await apiFetchAllPages<ApiCategory>(
    ENDPOINTS.COURSE.GET_ALL_CATEGORIES.path
  )
  return page.results
}
