import { Link } from "wouter";
import { type Movie } from "@workspace/api-client-react";
import RatingStars from "./RatingStars";
import { Badge } from "@/components/ui/badge";

interface MovieCardProps {
  movie: Movie;
  reason?: string;
  featured?: boolean;
}

export default function MovieCard({ movie, reason, featured = false }: MovieCardProps) {
  // We use placeholder images based on ID for cinematic flavor
  const imageId = (movie.id % 20) + 1;
  const coverUrl = `https://picsum.photos/seed/movie${imageId}/600/900`;
  const heroUrl = `https://picsum.photos/seed/movie${imageId}/1200/600`;

  const bgUrl = featured ? heroUrl : coverUrl;

  return (
    <Link href={`/movie/${movie.id}`} className="group relative block rounded-xl overflow-hidden bg-card border border-border shadow-md hover:shadow-xl hover:border-primary/30 transition-all duration-500 ease-out isolate">
      {/* Aspect Ratio Container */}
      <div className={featured ? "aspect-video" : "aspect-[2/3]"}>
        {/* Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${bgUrl})` }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute inset-0 bg-background/20" /> {/* Extra darkening */}

        {/* Content */}
        <div className="absolute inset-0 p-5 flex flex-col justify-end text-left z-10 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          {reason && (
            <div className="mb-auto self-start mt-2">
              <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30 font-medium tracking-wide">
                Why: {reason}
              </Badge>
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-3">
            {movie.genres.slice(0, 2).map(g => (
              <Badge key={g} variant="outline" className="bg-black/50 border-white/10 text-xs backdrop-blur-sm">
                {g}
              </Badge>
            ))}
            <span className="text-xs text-muted-foreground font-mono bg-black/50 px-2 py-0.5 rounded-md border border-white/10 backdrop-blur-sm">{movie.year}</span>
          </div>
          
          <h3 className={`font-serif font-bold text-foreground line-clamp-2 leading-tight ${featured ? 'text-4xl mb-4' : 'text-xl mb-2'}`}>
            {movie.title}
          </h3>
          
          <div className="flex items-center justify-between mt-1 opacity-80 group-hover:opacity-100 transition-opacity duration-500">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <RatingStars movieId={movie.id} initialRating={movie.userRating} size="sm" />
            </div>
            {movie.avgRating > 0 && (
              <div className="text-xs font-medium text-white/70 bg-white/10 px-2 py-1 rounded-md backdrop-blur-sm">
                ★ {movie.avgRating.toFixed(1)}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
