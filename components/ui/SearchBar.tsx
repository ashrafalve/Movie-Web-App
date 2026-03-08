'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FaSearch } from 'react-icons/fa';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/browse?search=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative w-full md:w-72">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search movies..."
        className="w-full px-4 py-2.5 pl-10 bg-zinc-800/80 border border-zinc-700 hover:border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:border-red-600 focus:bg-zinc-800 transition-all"
      />
      <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
    </form>
  );
}
