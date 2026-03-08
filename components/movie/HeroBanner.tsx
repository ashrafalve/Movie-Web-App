'use client';

import { Movie } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { FaPlay, FaInfoCircle, FaStar, FaClock, FaCalendarAlt } from 'react-icons/fa';

interface HeroBannerProps {
  movie: Movie;
}

export default function HeroBanner({ movie }: HeroBannerProps) {
  return (
    <div className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src={movie.backdrop_path}
        alt={movie.title}
        fill
        priority
        className="object-cover"
        onError={(e) => {
          // Fallback to poster on error
          (e.target as HTMLImageElement).src = movie.poster_path;
        }}
      />
      
      {/* Gradient Overlays - More refined */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" />
      
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 pb-16 md:pb-24">
        <div className="container-custom">
          <div className="max-w-2xl">
            {/* Meta Info Bar */}
            <div className="flex items-center gap-4 mb-4">
              <span className="flex items-center gap-1.5 text-yellow-500 text-sm font-semibold">
                <FaStar className="text-xs" /> 
                <span>{movie.vote_average.toFixed(1)}</span>
              </span>
              <span className="w-1 h-1 bg-zinc-500 rounded-full"></span>
              <span className="flex items-center gap-1.5 text-zinc-300 text-sm">
                <FaCalendarAlt className="text-xs" />
                {movie.release_date?.split('-')[0]}
              </span>
              <span className="w-1 h-1 bg-zinc-500 rounded-full"></span>
              <span className="flex items-center gap-1.5 text-zinc-300 text-sm">
                <FaClock className="text-xs" />
                {movie.runtime} min
              </span>
              <span className="ml-2 px-2 py-0.5 bg-red-600 text-white text-xs font-bold rounded">HD</span>
            </div>
            
            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight tracking-tight">
              {movie.title}
            </h1>
            
            {/* Tagline */}
            {movie.tagline && (
              <p className="text-zinc-300 text-base md:text-lg italic mb-4 opacity-90">
                "{movie.tagline}"
              </p>
            )}
            
            {/* Overview */}
            <p className="text-zinc-300 text-sm md:text-base line-clamp-2 md:line-clamp-3 mb-5 leading-relaxed">
              {movie.overview}
            </p>
            
            {/* Genre Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {movie.genres?.slice(0, 4).map((genre) => (
                <span
                  key={genre.id}
                  className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs text-white/90 font-medium border border-white/10 hover:bg-white/20 transition-colors cursor-default"
                >
                  {genre.name}
                </span>
              ))}
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                href={`/watch/${movie.id}`}
                className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-all hover:shadow-xl hover:shadow-red-600/30 hover:-translate-y-0.5"
              >
                <FaPlay className="text-sm" /> 
                <span>Play Now</span>
              </Link>
              <Link
                href={`/movie/${movie.id}`}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-medium rounded-lg transition-all border border-white/10 hover:border-white/20"
              >
                <FaInfoCircle /> 
                <span>More Info</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
