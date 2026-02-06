'use client';

import React, { useState } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/16/solid';
import { FilmIcon } from '@heroicons/react/24/outline';

const NavBar = () => {
  const [searchInput, setSearchInput] = useState('');

  return (
    <nav className="flex items-center justify-between p-4 border-b">
      <div className="flex items-center space-x-3">
        <FilmIcon className="w-6" />
        <h3 className="text-lg font-semibold">Media Scout</h3>
      </div>
      <div className="relative">
        <input
          type="text"
          placeholder="Search..."
          className="border px-5 py-2 rounded-full focus:outline-none text-white pr-12"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <MagnifyingGlassIcon className="w-6 absolute right-4 top-1/2 -translate-y-1/2" />
      </div>
    </nav>
  );
};

export default NavBar;
