import { Router } from "express";
import { MOVIES } from "../data/movies";
import { userRatings } from "./ratings";

const router = Router();

/**
 * Content-based filtering recommendation engine.
 *
 * Algorithm:
 * 1. Build a user genre preference profile from their ratings (weighted by rating score).
 * 2. For each unrated movie, compute a similarity score:
 *    - Genre overlap with the user's weighted preference vector.
 *    - Quality bias: multiply by the movie's own avgRating.
 * 3. Return the top-N scored movies with human-readable reasons.
 */
function computeRecommendations() {
  if (userRatings.size === 0) {
    // Cold start: return highest-rated unrated movies
    return MOVIES.filter((m) => !userRatings.has(m.id))
      .sort((a, b) => b.avgRating - a.avgRating)
      .slice(0, 10)
      .map((movie) => ({
        movie: { ...movie, userRating: null },
        score: movie.avgRating,
        reason: "Highly rated by the community",
      }));
  }

  // Step 1: Build genre preference profile (genre -> weighted sum of ratings)
  const genreWeights = new Map<string, number>();
  const genreCounts = new Map<string, number>();

  for (const [movieId, rating] of userRatings.entries()) {
    const movie = MOVIES.find((m) => m.id === movieId);
    if (!movie) continue;

    // Weight: normalize rating to [-1, 1] — ratings below 3 penalize genres
    const weight = (rating - 3) / 2;

    for (const genre of movie.genres) {
      genreWeights.set(genre, (genreWeights.get(genre) ?? 0) + weight);
      genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + 1);
    }
  }

  // Normalize weights
  for (const [genre, count] of genreCounts.entries()) {
    const raw = genreWeights.get(genre) ?? 0;
    genreWeights.set(genre, raw / count);
  }

  // Step 2: Score unrated movies
  const scored = MOVIES.filter((m) => !userRatings.has(m.id)).map((movie) => {
    // Genre similarity: average genre weight for this movie's genres
    const matchedGenres = movie.genres.filter((g) =>
      genreWeights.has(g) && (genreWeights.get(g) ?? 0) > 0
    );

    const genreScore =
      movie.genres.reduce((sum, genre) => {
        return sum + (genreWeights.get(genre) ?? 0);
      }, 0) / movie.genres.length;

    // Quality boost from movie's own community rating
    const qualityScore = (movie.avgRating - 3) / 2;

    // Combined score (70% user preference match, 30% quality)
    const totalScore = genreScore * 0.7 + qualityScore * 0.3;

    // Build a human-readable reason
    let reason: string;
    if (matchedGenres.length > 0) {
      const topGenres = matchedGenres.slice(0, 2).join(" & ");
      reason = `Based on your love of ${topGenres}`;
    } else {
      reason = `Highly rated in genres you might enjoy`;
    }

    return {
      movie: { ...movie, userRating: null },
      score: Math.round(totalScore * 100) / 100,
      reason,
    };
  });

  // Sort by score descending, return top 10
  return scored
    .filter((s) => s.score > -0.5) // drop strongly anti-matched genres
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);
}

router.get("/recommendations", (_req, res) => {
  res.json(computeRecommendations());
});

export default router;
