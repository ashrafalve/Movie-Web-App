'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Movie, Review } from '@/types';
import { movieService } from '@/services/movies';
import { FaPlay, FaStar, FaPlus, FaHeart, FaCalendarAlt, FaClock, FaChevronRight } from 'react-icons/fa';
import MovieCard from '@/components/movie/MovieCard';
import VideoPlayer from '@/components/movie/VideoPlayer';
import ReviewCard from '@/components/review/ReviewCard';
import ReviewForm from '@/components/review/ReviewForm';
import { MovieDetailSkeleton } from '@/components/ui/LoadingSkeleton';
import { useMovieStore } from '@/store/movieStore';

export default function MovieDetailPage() {
  const params = useParams();
  const movieId = Number(params.id);
  
  const [movie, setMovie] = useState<Movie | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [recommendedMovies, setRecommendedMovies] = useState<Movie[]>([]);
  const [showTrailer, setShowTrailer] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  const { addToWatchlist, removeFromWatchlist, toggleLike, isInWatchlist, isLiked } = useMovieStore();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [movieData, movieReviews, recommended] = await Promise.all([
          movieService.getMovieById(movieId),
          movieService.getMovieReviews(movieId),
          movieService.getRecommendedMovies(movieId),
        ]);

        setMovie(movieData);
        setReviews(movieReviews);
        setRecommendedMovies(recommended);
      } catch (error) {
        console.error('Failed to fetch movie:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [movieId]);

  const handleReviewSubmitted = async () => {
    const updatedReviews = await movieService.getMovieReviews(movieId);
    setReviews(updatedReviews);
  };

  const handleWatchlist = () => {
    if (!movie) return;
    if (isInWatchlist(movie.id)) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  const handleLike = () => {
    if (!movie) return;
    toggleLike(movie);
  };

  if (isLoading) {
    return (
      <div className="bg-black min-h-screen pt-20">
        <MovieDetailSkeleton />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="bg-black min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl text-white mb-4">Movie not found</h1>
          <Link href="/" className="text-red-500 hover:underline">Go back home</Link>
        </div>
      </div>
    );
  }

  const inWatchlist = isInWatchlist(movie.id);
  const liked = isLiked(movie.id);

  return (
    <div className="bg-black min-h-screen pt-16">
      {/* Backdrop */}
      <div className="relative h-[50vh] md:h-[65vh]">
        <Image
          src={movie.backdrop_path}
          alt={movie.title}
          fill
          className="object-cover"
          priority
          onError={(e) => {
            (e.target as HTMLImageElement).src = movie.poster_path;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container-custom -mt-48 relative z-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Poster */}
          <div className="w-full lg:w-72 flex-shrink-0">
            <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-2xl border border-zinc-800/50">
              <Image
                src={movie.poster_path}
                alt={movie.title}
                fill
                className="object-cover"
                priority
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/file.svg';
                }}
              />
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 pb-12">
            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight">
              {movie.title}
            </h1>
            
            {/* Tagline */}
            {movie.tagline && (
              <p className="text-zinc-400 text-lg italic mb-5">"{movie.tagline}"</p>
            )}

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
              <span className="flex items-center gap-1.5 text-yellow-500 font-semibold">
                <FaStar className="text-xs" /> 
                <span>{movie.vote_average.toFixed(1)}</span>
              </span>
              <span className="text-zinc-500">({movie.vote_count.toLocaleString()} votes)</span>
              <span className="w-1 h-1 bg-zinc-600 rounded-full"></span>
              <span className="flex items-center gap-1.5 text-zinc-400">
                <FaCalendarAlt className="text-xs" />
                {movie.release_date?.split('-')[0]}
              </span>
              <span className="w-1 h-1 bg-zinc-600 rounded-full"></span>
              <span className="flex items-center gap-1.5 text-zinc-400">
                <FaClock className="text-xs" />
                {movie.runtime} min
              </span>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-8">
              {movie.genres?.map((genre) => (
                <Link
                  key={genre.id}
                  href={`/browse?genre=${genre.id}`}
                  className="px-4 py-1.5 bg-zinc-800/80 hover:bg-zinc-700 rounded-full text-sm text-zinc-200 transition-colors"
                >
                  {genre.name}
                </Link>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mb-8">
              <Link
                href={`/watch/${movie.id}`}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-red-600/20"
              >
                <FaPlay className="text-sm" /> 
                <span>Play</span>
              </Link>
              <button
                onClick={() => setShowTrailer(!showTrailer)}
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg transition-colors"
              >
                <FaPlay className="text-sm" /> 
                <span>Trailer</span>
              </button>
              <button
                onClick={handleWatchlist}
                className={`inline-flex items-center gap-2.5 px-5 py-3 font-medium rounded-lg transition-all ${
                  inWatchlist 
                    ? 'bg-red-600 text-white' 
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                <FaPlus className={inWatchlist ? 'rotate-45' : ''} />
                <span>{inWatchlist ? 'Added' : 'Watchlist'}</span>
              </button>
              <button
                onClick={handleLike}
                className={`inline-flex items-center gap-2.5 px-5 py-3 font-medium rounded-lg transition-all ${
                  liked 
                    ? 'bg-red-600 text-white' 
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                <FaHeart className={liked ? 'fill-current' : ''} />
                <span>{liked ? 'Liked' : 'Like'}</span>
              </button>
            </div>

            {/* Trailer */}
            {showTrailer && movie.trailer_url && (
              <div className="mb-10">
                <VideoPlayer videoUrl={movie.trailer_url} title={`${movie.title} Trailer`} />
              </div>
            )}

            {/* Overview */}
            <div className="mb-10">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                Overview
              </h3>
              <p className="text-zinc-300 leading-relaxed text-base">{movie.overview}</p>
            </div>

            {/* Cast */}
            {movie.cast && movie.cast.length > 0 && (
              <div className="mb-10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  Cast
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                  {movie.cast.slice(0, 5).map((actor) => (
                    <div key={actor.id} className="text-center">
                      <div className="relative w-16 h-16 mx-auto mb-2 rounded-full overflow-hidden bg-zinc-800 ring-2 ring-zinc-700">
                        <Image
                          src={actor.profile_path}
                          alt={actor.name}
                          fill
                          className="object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/file.svg';
                          }}
                        />
                      </div>
                      <p className="text-white text-sm font-medium truncate">{actor.name}</p>
                      <p className="text-zinc-500 text-xs truncate">{actor.character}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="py-10 border-t border-zinc-800">
          <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
            Reviews
            {reviews.length > 0 && (
              <span className="text-base font-normal text-zinc-500">({reviews.length})</span>
            )}
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
                </div>
              ) : (
                <div className="bg-zinc-900/50 rounded-xl p-8 text-center border border-zinc-800/50">
                  <p className="text-zinc-400">No reviews yet. Be the first to review!</p>
                </div>
              )}
            </div>
            
            <div>
              <ReviewForm movieId={movie.id} onSuccess={handleReviewSubmitted} />
            </div>
          </div>
        </div>

        {/* Recommended Movies */}
        {recommendedMovies.length > 0 && (
          <div className="py-10 border-t border-zinc-800">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-white">Recommended</h2>
              <Link 
                href="/browse" 
                className="text-sm text-zinc-400 hover:text-white flex items-center gap-1 transition-colors"
              >
                View All <FaChevronRight className="text-xs" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {recommendedMovies.slice(0, 5).map((movie) => (
                <MovieCard key={movie.id} movie={movie} size="small" />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
