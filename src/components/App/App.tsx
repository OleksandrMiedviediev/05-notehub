import css from './App.module.css'
import SearchBar from '../SearchBar/SearchBar'
import MovieGrid from '../MovieGrid/MovieGrid'
import Loader from '../Loader/Loader'
import ErrorMessage from '../ErrorMessage/ErrorMessage'
import MovieModal from '../MovieModal/MovieModal'
import ReactPaginate from '../ReactPaginate/ReactPaginate'
import { fetchMovies } from '../../services/movieService'
import type { Movie } from '../../types/movie'
import { useEffect, useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import { useQuery } from '@tanstack/react-query'

function App() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)

  const handleSearch = (searchQuery: string) => {
    setSelectedMovie(null)
    setQuery(searchQuery)
    setPage(1)
  }

  const { data, isPending, isError } = useQuery({
    queryKey: ['movies', query, page],
    queryFn: () => fetchMovies(query, page),
    enabled: Boolean(query),
  })

  useEffect(() => {
    if (query && data && data.results.length === 0) {
      toast.error('No movies found for your request.')
    }
  }, [data, query])

  const movies = data?.results ?? []
  const totalPages = data?.total_pages ?? 0

  return (
    <div className={css.app}>
      <SearchBar onSubmit={handleSearch} />
      {query && isPending && <Loader />}
      {query && isError && <ErrorMessage />}
      {query && !isPending && !isError && (
        <>
          {totalPages > 1 && (
            <ReactPaginate
              totalPages={totalPages}
              page={page}
              setPage={setPage}
            />
          )}
          <MovieGrid movies={movies} onSelect={setSelectedMovie} />
        </>
      )}
      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
      <Toaster />
    </div>
  );
}

export default App
