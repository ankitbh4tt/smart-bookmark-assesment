/**
 * Bookmark type definition for database records
 */
export type Bookmark = {
  id: string
  title: string
  url: string
  user_id: string
  created_at: string
}

/**
 * Form-level bookmark data (for creating)
 */
export type BookmarkFormData = {
  title: string
  url: string
}

/**
 * API response wrapper
 */
export type ApiResponse<T> = {
  data: T | null
  error: Error | null
}
