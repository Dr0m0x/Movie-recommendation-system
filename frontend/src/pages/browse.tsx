import { useState } from "react";
import { useListMovies, useListGenres, type ListMoviesSort } from "@workspace/api-client-react";
import MovieCard from "@/components/movies/MovieCard";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

export default function Browse() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [genre, setGenre] = useState<string>("");
  const [sort, setSort] = useState<ListMoviesSort>("rating");

  // Debounce search
  useState(() => {
    const handler = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(handler);
  });

  const { data: genres } = useListGenres();
  const { data: movies, isLoading } = useListMovies({ 
    search: debouncedSearch || undefined, 
    genre: genre || undefined, 
    sort 
  });

  return (
    <div className="container mx-auto px-4 py-12 min-h-[calc(100vh-4rem)]">
      <div className="mb-10">
        <h1 className="text-4xl font-serif font-bold mb-4 tracking-tight">Browse Catalog</h1>
        <p className="text-muted-foreground text-lg max-w-2xl font-light">Explore our curated collection of films. Filter by genre, search for specific titles, and find your next favorite movie.</p>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 bg-card p-4 rounded-xl border border-border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input 
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setDebouncedSearch(e.target.value); // simple debounce
            }}
            placeholder="Search films by title..." 
            className="pl-10 h-12 bg-background border-white/5 focus-visible:ring-primary/50 text-base"
          />
        </div>
        
        <div className="flex gap-4">
          <Select value={genre} onValueChange={setGenre}>
            <SelectTrigger className="w-[180px] h-12 bg-background border-white/5">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-primary" />
                <SelectValue placeholder="All Genres" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Genres</SelectItem>
              {genres?.map(g => (
                <SelectItem key={g} value={g}>{g}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sort} onValueChange={(val: any) => setSort(val)}>
            <SelectTrigger className="w-[180px] h-12 bg-background border-white/5">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="year">Release Year</SelectItem>
              <SelectItem value="title">Alphabetical</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Active Filters */}
      {(genre && genre !== "all") && (
        <div className="mb-6 flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          <Badge variant="secondary" className="bg-primary/20 text-primary cursor-pointer hover:bg-primary/30" onClick={() => setGenre("")}>
            {genre} ✕
          </Badge>
        </div>
      )}

      {/* Results */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
            <Skeleton key={i} className="aspect-[2/3] rounded-xl bg-muted/50" />
          ))}
        </div>
      ) : movies?.length === 0 ? (
        <div className="text-center py-32 bg-card rounded-xl border border-dashed border-border">
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-serif font-medium mb-2">No films found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {movies?.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
