'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Movie, Genre, MoviesResponse } from '@/types';
import { movieService } from '@/services/movies';
import MovieCard from '@/components/movie/MovieCard';
import GenreFilter from '@/components/ui/GenreFilter';
import SearchBar from '@/components/ui/SearchBar';
import { MovieCardSkeleton } from '@/components/ui/LoadingSkeleton';
import { FaFilm, FaSearch } from 'react-icons/fa';

function BrowseContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialGenre = searchParams.get('genre');
  
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(initialGenre ? Number(initialGenre) : null);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchGenres = async () => {
      const data = await movieService.getGenres();
      setGenres(data);
    };
    fetchGenres();
  }, []);

  useEffect(() => {
    const fetchMovies = async () => {
      setIsLoading(true);
      try {
        const response: MoviesResponse = await movieService.getMovies({
          genre: selectedGenre || undefined,
          search: searchQuery || undefined,
          page,
        });
        setMovies(response.results);
        setTotalPages(response.total_pages);
      } catch (error) {
        console.error('Failed to fetch movies:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, [selectedGenre, searchQuery, page]);

  const handleGenreSelect = (genreId: number | null) => {
    setSelectedGenre(genreId);
    setPage(1);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1);
  };

  return (
    <div className="bg-black min-h-screen pt-24 pb-12">
      <div className="container-custom">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">
            Browse Movies
          </h1>
          <p className="text-zinc-400">Discover thousands of movies and TV shows</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
          <SearchBar />
        </div>

        {/* Genre Filter */}
        <div className="mb-10">
          <GenreFilter
            genres={genres}
            selectedGenre={selectedGenre}
            onSelect={handleGenreSelect}
          />
        </div>

        {/* Results Info */}
        {!isLoading && movies.length > 0 && (
          <p className="text-zinc-400 text-sm mb-6">
            Showing {movies.length} movies
            {selectedGenre && genres.find(g => g.id === selectedGenre) && (
              <span> in <span className="text-white">{genres.find(g => g.id === selectedGenre)?.name}</span></span>
            )}
            {searchQuery && (
              <span> for "<span className="text-white">{searchQuery}</span>"</span>
            )}
          </p>
        )}

        {/* Loading State */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <MovieCardSkeleton key={i} />
            ))}
          </div>
        ) : movies.length > 0 ? (
          <>
            {/* Movies Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6 mb-10">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} size="small" />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Previous
                </button>
                <div className="flex items-center gap-2 px-4 py-2">
                  <span className="text-zinc-400 text-sm">
                    Page <span className="text-white font-medium">{page}</span> of <span className="text-white font-medium">{totalPages}</span>
                  </span>
                </div>
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          /* Empty State */
          <div className="text-center py-20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-zinc-800 flex items-center justify-center">
              <FaSearch className="text-zinc-500 text-3xl" />
            </div>
            <h3 className="text-xl text-white mb-2">No movies found</h3>
            <p className="text-zinc-500 max-w-md mx-auto">
              Try adjusting your filters or search terms to find what you're looking for
            </p>
            {(selectedGenre || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedGenre(null);
                  setSearchQuery('');
                  setPage(1);
                }}
                className="mt-6 px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-all"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function BrowsePage() {
  return (
    <Suspense fallback={
      <div className="bg-black min-h-screen pt-24 pb-12">
        <div className="container-custom">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {Array.from({ length: 12 }).map((_, i) => (
              <MovieCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    }>
      <BrowseContent />
    </Suspense>
  );
}
