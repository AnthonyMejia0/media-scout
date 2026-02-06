'use client';

import Link from 'next/link';
import { TVType } from '../types/media';
import { useState } from 'react';

function Show({ show }: { show: TVType }) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    show.poster_path && (
      <Link
        href="#"
        className="relative w-40 sm:w-44 md:w-48 block rounded-md overflow-hidden"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <img
          src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
          alt={show.name}
          className="w-full aspect-[2/3] object-cover"
        />

        <div
          className={`absolute top-2 right-2 bg-black/80 text-white text-md font-semibold px-2 py-1 rounded-md transition-opacity duration-700 ${isHovering ? 'opacity-100' : 'opacity-0'}`}
        >
          ★ {show.vote_average.toFixed(1)}
        </div>

        <div
          className={`absolute h-1/2 bottom-0 left-0 right-0 bg-black/85 p-3 transition-opacity duration-700 ${isHovering ? 'opacity-100' : 'opacity-0'}`}
        >
          <h3 className="text-sm font-semibold text-white leading-tight line-clamp-1">
            {show.name}
          </h3>

          <p className="text-sm font-bold text-gray-500 mt-1 line-clamp-3">
            {show.first_air_date}
          </p>

          <p className="text-sm text-zinc-300 mt-1 line-clamp-3">
            {show.overview}
          </p>
        </div>
      </Link>
    )
  );
}

export default Show;
