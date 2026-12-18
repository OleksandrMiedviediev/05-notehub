export interface Movie {
  id: number
  poster_path: string | null
  backdrop_path: string | null
  title: string
  overview: string
  release_date: string
  vote_average: number
}

export interface ReactPaginateProps {
  totalPages: number
  page: number
  setPage: (page: number) => void
}
export interface TMDBSearchResponse {
  page: number
  results: Movie[]
  total_pages: number
  total_results: number
}