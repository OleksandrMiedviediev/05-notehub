import axios, { type AxiosResponse } from 'axios'
import type { TMDBSearchResponse } from '../types/movie'


export async function fetchMovies(query: string, page: number): Promise<TMDBSearchResponse> {
  const token = import.meta.env.VITE_TMDB_TOKEN

  const response: AxiosResponse<TMDBSearchResponse> = await axios.get(
    'https://api.themoviedb.org/3/search/movie',
    {
      params: {
        query,
        page,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  )

  return response.data
}