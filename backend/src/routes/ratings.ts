import { Router } from "express";
import { MOVIES } from "../data/movies";
import { RateMovieBody, DeleteRatingParams } from "@workspace/api-zod";

const router = Router();

// In-memory store: movieId -> rating value
export const userRatings = new Map<number, number>();

router.get("/ratings", (_req, res) => {
  const ratings = Array.from(userRatings.entries()).map(([movieId, rating]) => {
    const movie = MOVIES.find((m) => m.id === movieId);
    return {
      movieId,
      rating,
      movieTitle: movie?.title ?? "Unknown",
      ratedAt: new Date().toISOString(),
    };
  });
  res.json(ratings);
});

router.post("/ratings", (req, res) => {
  const parsed = RateMovieBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid rating data" });
    return;
  }

  const { movieId, rating } = parsed.data;

  if (rating < 1 || rating > 5) {
    res.status(400).json({ error: "Rating must be between 1 and 5" });
    return;
  }

  const movie = MOVIES.find((m) => m.id === movieId);
  if (!movie) {
    res.status(404).json({ error: "Movie not found" });
    return;
  }

  userRatings.set(movieId, rating);

  res.json({
    movieId,
    rating,
    movieTitle: movie.title,
    ratedAt: new Date().toISOString(),
  });
});

router.delete("/ratings/:movieId", (req, res) => {
  const parsed = DeleteRatingParams.safeParse({
    movieId: Number(req.params.movieId),
  });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid movie id" });
    return;
  }

  userRatings.delete(parsed.data.movieId);
  res.status(204).send();
});

router.get("/stats", (_req, res) => {
  const totalRated = userRatings.size;

  if (totalRated === 0) {
    res.json({
      totalRated: 0,
      avgGiven: 0,
      favoriteGenre: "None yet",
      topRated: [],
    });
    return;
  }

  const ratings = Array.from(userRatings.entries());
  const avgGiven =
    ratings.reduce((sum, [, r]) => sum + r, 0) / ratings.length;

  // Genre frequency weighted by rating
  const genreScores = new Map<string, number>();
  for (const [movieId, rating] of ratings) {
    const movie = MOVIES.find((m) => m.id === movieId);
    if (!movie) continue;
    for (const genre of movie.genres) {
      genreScores.set(genre, (genreScores.get(genre) ?? 0) + rating);
    }
  }

  const favoriteGenre =
    Array.from(genreScores.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] ??
    "None yet";

  const topRated = ratings
    .filter(([, r]) => r >= 4)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([movieId]) => {
      const movie = MOVIES.find((m) => m.id === movieId)!;
      return { ...movie, userRating: userRatings.get(movie.id) ?? null };
    });

  res.json({
    totalRated,
    avgGiven: Math.round(avgGiven * 10) / 10,
    favoriteGenre,
    topRated,
  });
});

export default router;
