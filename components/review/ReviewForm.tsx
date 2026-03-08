'use client';

import { useState } from 'react';
import RatingStars from './RatingStars';
import { reviewService } from '@/services/reviews';
import { useAuthStore } from '@/store/authStore';
import Link from 'next/link';

interface ReviewFormProps {
  movieId: number;
  onSuccess?: () => void;
}

export default function ReviewForm({ movieId, onSuccess }: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      setError('Please login to write a review');
      return;
    }

    if (rating === 0) {
      setError('Please select a rating');
      return;
    }

    if (!content.trim()) {
      setError('Please write a review');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      await reviewService.createReview(movieId, rating, content);
      setRating(0);
      setContent('');
      onSuccess?.();
    } catch {
      setError('Failed to submit review');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="bg-zinc-900/50 rounded-xl p-6 text-center border border-zinc-800/50">
        <p className="text-zinc-400 mb-4">Sign in to share your thoughts</p>
        <div className="flex gap-3">
          <Link
            href="/login"
            className="flex-1 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors"
          >
            Sign Up
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-800/50">
      <h3 className="text-white font-semibold mb-5">Write a Review</h3>
      
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2.5 rounded-lg mb-4 text-sm">
          {error}
        </div>
      )}
      
      <div className="mb-4">
        <label className="text-zinc-400 text-sm mb-2.5 block">Your Rating</label>
        <RatingStars rating={rating} onRatingChange={setRating} size={24} />
      </div>
      
      <div className="mb-5">
        <label className="text-zinc-400 text-sm mb-2.5 block">Your Review</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share your thoughts about this movie..."
          className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 hover:border-zinc-600 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-red-600 transition-all resize-none"
          rows={4}
        />
      </div>
      
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 bg-red-600 hover:bg-red-700 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-all"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
}
