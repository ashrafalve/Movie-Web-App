"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FaFilm, FaGithub, FaTwitter, FaInstagram, FaHeart } from 'react-icons/fa';

// Use a server component wrapper to avoid hydration issues with date
function FooterContent() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/50">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <div className="w-9 h-9 rounded-lg bg-red-600 flex items-center justify-center">
                <FaFilm className="text-white text-lg" />
              </div>
              <span className="text-white text-xl font-bold tracking-tight">MovieBox</span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Your ultimate destination for streaming movies and TV shows. Discover, watch, and share your favorite content.
            </p>
          </div>

          {/* Browse Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Browse</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/browse" className="text-zinc-400 text-sm hover:text-white transition-colors">
                  All Movies
                </Link>
              </li>
              <li>
                <Link href="/browse?genre=28" className="text-zinc-400 text-sm hover:text-white transition-colors">
                  Action
                </Link>
              </li>
              <li>
                <Link href="/browse?genre=878" className="text-zinc-400 text-sm hover:text-white transition-colors">
                  Sci-Fi
                </Link>
              </li>
              <li>
                <Link href="/browse?genre=35" className="text-zinc-400 text-sm hover:text-white transition-colors">
                  Comedy
                </Link>
              </li>
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Account</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/profile" className="text-zinc-400 text-sm hover:text-white transition-colors">
                  Profile
                </Link>
              </li>
              <li>
                <Link href="/profile?tab=watchlist" className="text-zinc-400 text-sm hover:text-white transition-colors">
                  Watchlist
                </Link>
              </li>
              <li>
                <Link href="/profile?tab=liked" className="text-zinc-400 text-sm hover:text-white transition-colors">
                  Liked Movies
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Connect</h4>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-zinc-800/50 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-red-600 transition-all"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-zinc-800/50 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-red-600 transition-all"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-zinc-800/50 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-red-600 transition-all"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-zinc-800/50 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="text-zinc-500 text-sm">
              &copy; {currentYear} MovieBox. All rights reserved.
            </p>
            <p className="text-zinc-500 text-sm flex items-center gap-1">
              Built with <FaHeart className="text-red-600 text-xs" /> using Next.js & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Footer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <footer className="bg-zinc-950 border-t border-zinc-800/50">
        <div className="container-custom py-12 md:py-16">
          <div className="border-t border-zinc-800/50 pt-8 text-center">
            <p className="text-zinc-500 text-sm">
              &copy; {new Date().getFullYear()} MovieBox. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    );
  }

  return <FooterContent />;
}
