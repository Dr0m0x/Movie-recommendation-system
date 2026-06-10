import { Router } from "express";
import { MOVIES, GENRES } from "../data/movies";
import { userRatings } from "./ratings";
import {
  ListMoviesQueryParams,
  GetMovieParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/movies", (req, res) => {
  const parsed = ListMoviesQueryParams.safeParse(req.query);
  const params = parsed.success ? parsed.data : {};

  let movies = MOVIES.map((m) => ({
    ...m,
    userRating: userRatings.get(m.id) ?? null,
  }));

  if (params.search) {
    const q = params.search.toLowerCase();
    movies = movies.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q) ||
        m.genres.some((g) => g.toLowerCase().includes(q))
    );
  }

  if (params.genre) {
    movies = movies.filter((m) =>
      m.genres.some((g) => g.toLowerCase() === params.genre!.toLowerCase())
    );
  }

  if (params.sort === "year") {
    movies.sort((a, b) => b.year - a.year);
  } else if (params.sort === "title") {
    movies.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    movies.sort((a, b) => b.avgRating - a.avgRating);
  }

  res.json(movies);
});

router.get("/movies/trending", (_req, res) => {
  const movies = MOVIES.map((m) => ({
    ...m,
    userRating: userRatings.get(m.id) ?? null,
  }))
    .sort((a, b) => b.avgRating * Math.log(b.totalRatings + 1) - a.avgRating * Math.log(a.totalRatings + 1))
    .slice(0, 12);

  res.json(movies);
});

router.get("/movies/:id", (req, res) => {
  const parsed = GetMovieParams.safeParse({ id: Number(req.params.id) });
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid movie id" });
    return;
  }

  const movie = MOVIES.find((m) => m.id === parsed.data.id);
  if (!movie) {
    res.status(404).json({ error: "Movie not found" });
    return;
  }

  res.json({
    ...movie,
    userRating: userRatings.get(movie.id) ?? null,
  });
});

router.get("/genres", (_req, res) => {
  res.json(GENRES);
});

export default router;
