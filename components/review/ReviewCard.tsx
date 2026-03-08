'use client';

import { Review } from '@/types';
import Image from 'next/image';
import RatingStars from './RatingStars';
import { formatDistanceToNow } from '@/lib/utils';

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="bg-zinc-900/50 rounded-xl p-5 border border-zinc-800/50">
      <div className="flex items-start gap-4">
        <div className="relative w-11 h-11 rounded-full overflow-hidden bg-zinc-800 flex-shrink-0 ring-2 ring-zinc-700">
          {review.user.avatar ? (
            <Image
              src={review.user.avatar}
              alt={review.user.username}
              fill
              className="object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-zinc-400 font-medium">
              {review.user.username[0].toUpperCase()}
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="font-medium text-white">{review.user.username}</span>
            <span className="text-zinc-500 text-xs">
              {formatDistanceToNow(review.created_at)}
            </span>
          </div>
          
          <RatingStars rating={review.rating} readonly size={14} />
          
          <p className="text-zinc-300 mt-3 text-sm leading-relaxed">{review.content}</p>
        </div>
      </div>
    </div>
  );
}
