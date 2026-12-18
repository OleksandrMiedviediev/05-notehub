import type { MouseEvent } from 'react'
import type { Movie } from '../../types/movie'
import css from './MovieGrid.module.css'

interface MovieGridProps {
  onSelect: (movie: Movie) => void
  movies: Movie[]
}

export default function MovieGrid({ onSelect, movies }: MovieGridProps) {
  if (movies.length === 0) {
    return null
  }

  const handleClick = (event: MouseEvent<HTMLDivElement>, movie: Movie) => {
    event.stopPropagation()
    onSelect(movie)
  }

  return (
    <ul className={css.grid}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <div
            className={css.card}
            onClick={(event) => handleClick(event, movie)}
          >
            {movie.poster_path ? (
              <img
                className={css.image}
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                loading="lazy"
              />
            ) : (
              <div className={css.noPoster}>No poster available</div>
            )}
            <h2 className={css.title}>{movie.title}</h2>
          </div>
        </li>
      ))}
    </ul>
  )
}