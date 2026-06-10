import { useGetTrendingMovies } from "@workspace/api-client-react";
import MovieCard from "@/components/movies/MovieCard";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, Film } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: trendingMovies, isLoading } = useGetTrendingMovies();

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 px-4 flex items-center justify-center overflow-hidden min-h-[70vh]">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
          <div className="absolute inset-0 bg-background/80" />
        </div>
        
        <div className="container relative z-10 text-center max-w-4xl mx-auto">
          <Badge className="mb-6 bg-primary/20 text-primary border-primary/30 font-medium tracking-wider uppercase px-4 py-1">
            Personal Film Journal
          </Badge>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-foreground tracking-tight drop-shadow-xl">
            Discover Cinema. <br />
            <span className="text-primary italic font-normal">Curate Your Taste.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            An intimate space to track what you watch, uncover hidden gems, and build a library of films that matter to you.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/browse">
              <Button size="lg" className="h-14 px-8 text-base shadow-lg shadow-primary/20">
                <Film className="mr-2 w-5 h-5" /> Browse Catalog
              </Button>
            </Link>
            <Link href="/recommendations">
              <Button size="lg" variant="outline" className="h-14 px-8 text-base bg-background/50 backdrop-blur-sm border-white/10 hover:bg-white/5">
                View Recommendations <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="container mx-auto px-4 -mt-16 relative z-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-serif font-bold tracking-tight">Trending Now</h2>
            <p className="text-muted-foreground mt-2">What other cinephiles are watching</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <Skeleton key={i} className="aspect-[2/3] rounded-xl bg-muted/50" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {trendingMovies?.map(movie => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// Temporary inline badge since we didn't import it in home
function Badge({ children, className }: { children: React.ReactNode, className?: string }) {
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${className}`}>{children}</span>
}