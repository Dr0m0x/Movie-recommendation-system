import { useGetRatings, useGetStats, useDeleteRating, getGetRatingsQueryKey, getGetStatsQueryKey, getListMoviesQueryKey, getGetRecommendationsQueryKey } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Star, Film, TrendingUp, Trash2, Clock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import RatingStars from "@/components/movies/RatingStars";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";

export default function Ratings() {
  const { data: ratings, isLoading: isLoadingRatings } = useGetRatings();
  const { data: stats, isLoading: isLoadingStats } = useGetStats();
  
  const deleteRating = useDeleteRating();
  const queryClient = useQueryClient();

  const handleDelete = (movieId: number) => {
    deleteRating.mutate(
      { movieId },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getGetRatingsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetStatsQueryKey() });
          queryClient.invalidateQueries({ queryKey: getListMoviesQueryKey() });
          queryClient.invalidateQueries({ queryKey: getGetRecommendationsQueryKey() });
        }
      }
    );
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <h1 className="text-4xl font-serif font-bold mb-8 tracking-tight">My Film Journal</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatCard 
          icon={Film} 
          label="Total Rated" 
          value={isLoadingStats ? "-" : stats?.totalRated} 
          loading={isLoadingStats} 
        />
        <StatCard 
          icon={Star} 
          label="Average Rating" 
          value={isLoadingStats ? "-" : stats?.avgGiven ? stats.avgGiven.toFixed(1) : "0"} 
          loading={isLoadingStats} 
          highlight
        />
        <StatCard 
          icon={TrendingUp} 
          label="Favorite Genre" 
          value={isLoadingStats ? "-" : stats?.favoriteGenre || "None"} 
          loading={isLoadingStats} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-serif font-bold mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" /> Recent Log
          </h2>

          {isLoadingRatings ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-24 w-full rounded-xl bg-card border border-border" />)}
            </div>
          ) : ratings?.length === 0 ? (
            <div className="text-center py-16 bg-card rounded-xl border border-dashed border-border">
              <Star className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-serif font-medium mb-2">No films rated yet</h3>
              <p className="text-muted-foreground mb-6 max-w-sm mx-auto">Your film journal is empty. Start rating movies to build your profile and get recommendations.</p>
              <Link href="/browse">
                <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10">Browse Movies</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {ratings?.map(rating => (
                <div key={rating.movieId} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-card rounded-xl border border-border hover:border-primary/30 transition-colors group">
                  <div>
                    <Link href={`/movie/${rating.movieId}`} className="font-serif font-bold text-lg hover:text-primary transition-colors">
                      {rating.movieTitle}
                    </Link>
                    <p className="text-sm text-muted-foreground mt-1">
                      Rated on {rating.ratedAt ? format(new Date(rating.ratedAt), "MMM d, yyyy") : "Unknown"}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-6 mt-4 sm:mt-0">
                    <RatingStars movieId={rating.movieId} initialRating={rating.rating} />
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
                      onClick={() => handleDelete(rating.movieId)}
                      disabled={deleteRating.isPending}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-serif font-bold mb-6">Hall of Fame</h2>
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            {isLoadingStats ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => <Skeleton key={i} className="h-16 w-full rounded-lg bg-muted/50" />)}
              </div>
            ) : !stats?.topRated || stats.topRated.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">Rate some movies 4 or 5 stars to see them here.</p>
            ) : (
              <div className="space-y-4">
                {stats.topRated.map((movie, index) => (
                  <Link key={movie.id} href={`/movie/${movie.id}`} className="flex items-center gap-4 group">
                    <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold font-mono text-sm border border-primary/30">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-serif font-medium group-hover:text-primary transition-colors line-clamp-1">{movie.title}</h4>
                      <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <Star className="w-3 h-3 fill-primary text-primary" /> {movie.userRating}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, loading, highlight = false }: any) {
  return (
    <div className={`p-6 rounded-xl border ${highlight ? 'bg-primary/10 border-primary/30' : 'bg-card border-border'}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-lg ${highlight ? 'bg-primary/20 text-primary' : 'bg-white/5 text-muted-foreground'}`}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">{label}</h3>
      </div>
      <div className="text-4xl font-serif font-bold text-foreground">
        {loading ? <Skeleton className="h-10 w-24 bg-muted" /> : value}
      </div>
    </div>
  );
}
