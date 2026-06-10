import { useState } from "react";
import { Star } from "lucide-react";
import { useRateMovie, getGetRatingsQueryKey, getListMoviesQueryKey, getGetRecommendationsQueryKey, getGetStatsQueryKey, getGetMovieQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  movieId: number;
  initialRating?: number | null;
  size?: "sm" | "md" | "lg";
  readOnly?: boolean;
}

export default function RatingStars({ movieId, initialRating, size = "md", readOnly = false }: RatingStarsProps) {
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const queryClient = useQueryClient();
  const rateMovie = useRateMovie();
  
  const currentRating = initialRating || 0;
  const displayRating = hoverValue !== null ? hoverValue : currentRating;

  const handleRate = (rating: number) => {
    if (readOnly) return;
    
    rateMovie.mutate(
      { data: { movieId, rating } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetRatingsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getListMoviesQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetRecommendationsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetStatsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetMovieQueryKey(movieId) });
        }
      }
    );
  };

  const starSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-8 h-8"
  };

  return (
    <div 
      className={cn("flex items-center gap-1", !readOnly && "cursor-pointer", rateMovie.isPending && "opacity-50 pointer-events-none")}
      onMouseLeave={() => !readOnly && setHoverValue(null)}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readOnly || rateMovie.isPending}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleRate(star);
          }}
          onMouseEnter={() => !readOnly && setHoverValue(star)}
          className={cn(
            "transition-all duration-200 p-0.5 rounded-full hover:scale-110 outline-none focus-visible:ring-2 ring-primary",
            readOnly && "pointer-events-none"
          )}
        >
          <Star 
            className={cn(
              starSizes[size], 
              star <= displayRating 
                ? "fill-primary text-primary" 
                : "fill-transparent text-muted-foreground/40 hover:text-primary/50"
            )} 
          />
        </button>
      ))}
    </div>
  );
}
