import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

type RatingStarsProps = {
  rating: number;
  maxRating?: number;
  className?: string;
};

export function RatingStars({ rating, maxRating = 5, className }: RatingStarsProps) {
  const roundedRating = Math.round(rating);

  return (
    <div className={cn('flex items-center gap-0.5 text-primary', className)}>
      {[...Array(maxRating)].map((_, i) => (
        <Star
          key={i}
          className={cn('h-4 w-4', i < roundedRating ? 'fill-current' : '')}
        />
      ))}
    </div>
  );
}
