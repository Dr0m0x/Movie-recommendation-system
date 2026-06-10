import { useGetRecommendations } from "@workspace/api-client-react";
import MovieCard from "@/components/movies/MovieCard";
import { Sparkles, Film } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Recommendations() {
  const { data: recommendations, isLoading } = useGetRecommendations();

  return (
    <div className="container mx-auto px-4 py-12 min-h-[calc(100vh-4rem)]">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-6">
          <Sparkles className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6 tracking-tight">Curated For You</h1>
        <p className="text-muted-foreground text-lg font-light leading-relaxed">
          Based on your ratings and viewing history, we've handpicked these films just for you. 
          The more you rate, the better these recommendations get.
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Skeleton key={i} className="aspect-video rounded-xl bg-card border border-border" />
          ))}
        </div>
      ) : recommendations?.length === 0 ? (
        <div className="max-w-md mx-auto text-center py-16 bg-card rounded-2xl border border-dashed border-border">
          <Film className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-serif font-medium mb-2">We need more data</h3>
          <p className="text-muted-foreground mb-6 px-6">
            Rate a few more movies so we can learn your taste and curate personalized recommendations.
          </p>
          <Link href="/browse">
            <Button className="shadow-lg shadow-primary/20">Discover Movies</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recommendations?.map(rec => (
            <MovieCard 
              key={rec.movie.id} 
              movie={rec.movie} 
              reason={rec.reason}
              featured={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}
