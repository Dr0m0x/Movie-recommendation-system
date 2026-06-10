import { useRoute } from "wouter";
import { useGetMovie } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import RatingStars from "@/components/movies/RatingStars";
import { Badge } from "@/components/ui/badge";
import { Clock, Calendar, Users, Star, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function MovieDetail() {
  const [, params] = useRoute("/movie/:id");
  const movieId = params?.id ? parseInt(params.id) : 0;
  
  const { data: movie, isLoading, error } = useGetMovie(movieId, {
    query: { enabled: !!movieId }
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Skeleton className="h-[60vh] w-full bg-muted/30" />
        <div className="container mx-auto px-4 -mt-32 relative z-10">
          <Skeleton className="h-64 w-full max-w-4xl bg-card rounded-2xl" />
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif font-bold mb-4">Movie not found</h1>
          <Link href="/browse" className="text-primary hover:underline">Return to catalog</Link>
        </div>
      </div>
    );
  }

  const imageId = (movie.id % 20) + 1;
  const heroUrl = `https://picsum.photos/seed/movie${imageId}/1920/1080`;

  return (
    <div className="min-h-screen pb-24">
      {/* Hero Backdrop */}
      <div className="relative h-[60vh] w-full isolate">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroUrl})`, backgroundAttachment: 'fixed' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-black/40" /> {/* Extra dark wash */}
        
        <div className="absolute top-8 left-8 z-20">
          <Link href="/browse" className="inline-flex items-center gap-2 text-white/70 hover:text-white bg-black/40 px-4 py-2 rounded-full backdrop-blur-md transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 -mt-48 relative z-10">
        <div className="max-w-5xl mx-auto">
          
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Poster */}
            <div className="w-48 md:w-64 shrink-0 rounded-xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10 hidden md:block">
              <img src={`https://picsum.photos/seed/movie${imageId}/600/900`} alt={movie.title} className="w-full h-auto" />
            </div>

            {/* Info */}
            <div className="flex-1 text-white">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30 backdrop-blur-md">
                  {movie.year}
                </Badge>
                {movie.genres.map(g => (
                  <Badge key={g} variant="secondary" className="bg-white/10 text-white border-white/20 backdrop-blur-md hover:bg-white/20">
                    {g}
                  </Badge>
                ))}
              </div>

              <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 drop-shadow-lg leading-tight">
                {movie.title}
              </h1>

              <div className="flex items-center gap-6 mb-8 text-white/80 bg-black/40 backdrop-blur-md inline-flex px-6 py-3 rounded-2xl border border-white/10">
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider mb-1 opacity-70">Community</span>
                  <div className="flex items-center gap-2 font-mono text-lg">
                    <Star className="w-5 h-5 fill-primary text-primary" /> 
                    {movie.avgRating > 0 ? movie.avgRating.toFixed(1) : "N/A"}
                  </div>
                </div>
                <div className="w-px h-10 bg-white/20" />
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider mb-1 opacity-70">Ratings</span>
                  <div className="flex items-center gap-2 font-mono text-lg">
                    <Users className="w-5 h-5" /> 
                    {movie.totalRatings}
                  </div>
                </div>
              </div>

              <div className="bg-card/80 backdrop-blur-xl border border-border p-8 rounded-2xl shadow-xl mt-4">
                <h3 className="text-xl font-serif font-bold mb-4 flex items-center gap-2">
                  <span className="w-8 h-px bg-primary inline-block" /> 
                  Synopsis
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed font-light mb-8">
                  {movie.description}
                </p>

                <div className="pt-8 border-t border-border">
                  <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-4">Your Rating</h3>
                  <div className="flex items-center gap-4 bg-background/50 p-4 rounded-xl inline-flex border border-white/5">
                    <RatingStars movieId={movie.id} initialRating={movie.userRating} size="lg" />
                    {movie.userRating && (
                      <span className="text-sm text-primary font-medium ml-2">
                        You rated this {movie.userRating} stars
                      </span>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
