'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { FaSearch, FaUser, FaSignOutAlt, FaFilm, FaHeart, FaList, FaBars, FaTimes } from 'react-icons/fa';
import { useAuthStore } from '@/store/authStore';
import { useMovieStore } from '@/store/movieStore';
import SearchBar from '@/components/ui/SearchBar';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  
  const { user, isAuthenticated, logout } = useAuthStore();
  const { watchlist, likedMovies } = useMovieStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-white/5">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 md:h-18">
            <div className="flex items-center gap-10">
              <Link href="/" className="flex items-center gap-3 group">
                <div className="w-9 h-9 rounded-lg bg-red-600 flex items-center justify-center transform group-hover:scale-110 transition-transform">
                  <FaFilm className="text-white text-lg" />
                </div>
                <span className="text-white text-xl font-bold tracking-tight">MovieBox</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/browse', label: 'Browse' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
      style={{
        borderBottom: isScrolled ? '1px solid rgba(255,255,255,0.05)' : 'none'
      }}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <div className="flex items-center gap-10">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-lg bg-red-600 flex items-center justify-center transform group-hover:scale-110 transition-transform">
                <FaFilm className="text-white text-lg" />
              </div>
              <span className="text-white text-xl font-bold tracking-tight">MovieBox</span>
            </Link>
            
            {/* Navigation Links - Desktop */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    pathname === link.href 
                      ? 'text-white bg-white/10' 
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Side - Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            {showSearch && (
              <div className="hidden md:block">
                <SearchBar />
              </div>
            )}
            
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
            >
              <FaSearch />
            </button>

            {/* Authenticated User Actions */}
            {isAuthenticated ? (
              <>
                {/* Watchlist */}
                <Link
                  href="/profile?tab=watchlist"
                  className="hidden md:flex w-10 h-10 items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-all relative"
                  title="Watchlist"
                >
                  <FaList />
                  {watchlist.length > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {watchlist.length}
                    </span>
                  )}
                </Link>
                
                {/* Liked Movies */}
                <Link
                  href="/profile?tab=liked"
                  className="hidden md:flex w-10 h-10 items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-all relative"
                  title="Liked Movies"
                >
                  <FaHeart />
                  {likedMovies.length > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {likedMovies.length}
                    </span>
                  )}
                </Link>
                
                {/* User Menu */}
                <div className="flex items-center gap-2 ml-2">
                  <Link href="/profile" className="flex items-center gap-2 p-1 rounded-lg hover:bg-white/5 transition-all">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-zinc-700 ring-2 ring-zinc-600">
                      {user?.avatar ? (
                        <Image
                          src={user.avatar}
                          alt={user.username}
                          width={32}
                          height={32}
                          className="object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white">
                          <FaUser />
                        </div>
                      )}
                    </div>
                  </Link>
                  <button
                    onClick={logout}
                    className="hidden md:flex w-10 h-10 items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
                    title="Logout"
                  >
                    <FaSignOutAlt />
                  </button>
                </div>
              </>
            ) : (
              /* Guest Actions */
              <div className="hidden md:flex items-center gap-3 ml-4">
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-all hover:shadow-lg hover:shadow-red-600/20"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-all"
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/5 space-y-3">
            {/* Mobile Search */}
            <div className="mb-4">
              <SearchBar />
            </div>
            
            {/* Mobile Nav Links */}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium ${
                  pathname === link.href 
                    ? 'text-white bg-white/10' 
                    : 'text-zinc-400'
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Mobile Auth */}
            {isAuthenticated ? (
              <>
                <Link
                  href="/profile?tab=watchlist"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-lg text-zinc-400"
                >
                  <span className="flex items-center gap-2">
                    <FaList /> Watchlist
                  </span>
                  {watchlist.length > 0 && (
                    <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                      {watchlist.length}
                    </span>
                  )}
                </Link>
                <Link
                  href="/profile?tab=liked"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-lg text-zinc-400"
                >
                  <span className="flex items-center gap-2">
                    <FaHeart /> Liked Movies
                  </span>
                  {likedMovies.length > 0 && (
                    <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                      {likedMovies.length}
                    </span>
                  )}
                </Link>
              </>
            ) : (
              <div className="flex gap-3 pt-2">
                <Link
                  href="/login"
                  className="flex-1 px-4 py-3 text-center text-sm font-medium text-zinc-300 bg-white/5 rounded-lg"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="flex-1 px-4 py-3 text-center text-sm font-medium text-white bg-red-600 rounded-lg"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
