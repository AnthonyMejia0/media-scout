import { use } from 'react';
import { fetchTrending } from './services/tmdb';
import { MovieType, TVType } from './types/media';
import Movie from './components/Movie';
import Show from './components/Show';

export default async function Home() {
  const movieResponse = await fetchTrending('movie');
  const tvResponse = await fetchTrending('tv');
  const movies: MovieType[] = movieResponse as MovieType[];
  const shows: TVType[] = tvResponse as TVType[];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Welcome to Media Scout</h1>
      <p className="mt-2">Your one-stop solution for all your media needs.</p>

      <div>
        <h2 className="text-3xl font-semibold mt-12">Trending Movies</h2>
        {movies.length === 0 ? (
          <p className="mt-4">No trending movies available at the moment.</p>
        ) : (
          <div className="flex flex-row overflow-x-auto gap-4 mt-4">
            {movies.map((movie) => (
              <div key={movie.id}>
                <Movie movie={movie} />
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-3xl font-semibold mt-12">Trending Shows</h2>
        {shows.length === 0 ? (
          <p className="mt-4">No trending shows available at the moment.</p>
        ) : (
          <div className="flex flex-row overflow-x-auto gap-4 mt-4">
            {shows.map((show) => (
              <div key={show.id}>
                <Show show={show} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
