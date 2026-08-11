import { ImageType, Response } from "./types"

const fields = [
    'id',
    '_score',
    'image_id',
    'title',
    'artist_display'
]

export const artFetcher = async (
  search: string,
  signal?: AbortSignal
): Promise<ImageType[]> => {
  const params = new URLSearchParams({
    q: search.trim(),
    fields: fields.join(','),
  })

  const response = await fetch(
    `https://api.artic.edu/api/v1/artworks/search?${params}`,
    { signal }
  )

  if (!response.ok) {
    throw new Error(`Art search failed with status ${response.status}`)
  }

  const result: Response = await response.json()
  return result.data
}
