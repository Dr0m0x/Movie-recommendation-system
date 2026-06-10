# Movie-recommendation-system

Cinephile — Movie Recommendation System
A web-based movie recommendation system built with React and Node.js. Users rate films and receive personalized recommendations powered by a content-based filtering algorithm.

Built for an AI/HCI course project demonstrating recommendation system design, user interaction principles, and ethical AI considerations.

Live Demo
Deployed at: (https://ai-hci-project.replit.app/)

Features
Browse a catalog of 30 curated films with search, genre filtering, and sorting
Rate movies 1–5 stars directly from any page
Personalized recommendations generated from your rating history
My Ratings — personal journal with stats (average rating, favorite genre, top-rated films)
Transparent AI — each recommendation shows why it was suggested (e.g., "Based on your love of Sci-Fi & Drama")
Recommendation Algorithm
This system uses content-based filtering:

Build a genre preference profile — each rating you give updates a weighted vector of genre preferences. Ratings above 3 boost a genre; ratings below 3 penalize it.
Score unrated movies — every unrated film is scored by the overlap between its genres and your preference vector (70% weight) plus the film's community quality rating (30% weight).
Cold-start fallback — if you have no ratings yet, the system returns the highest community-rated films.
Reason generation — each recommendation includes a human-readable explanation derived from the top matching genres.
Tech Stack
Layer	Technology
Frontend	React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui
Backend	Node.js, Express 5, TypeScript
API Contract	OpenAPI 3.1, Orval (codegen)
Routing	Wouter
Data Fetching	TanStack Query (React Query)
Storage	In-memory (session-based ratings)
Project Structure
frontend/src/
  pages/
    Home.tsx          # Trending movies, hero section
    Browse.tsx        # Full catalog with search & filters
    Recommendations.tsx  # Personalized "For You" page
    Ratings.tsx       # Personal rating journal & stats
    MovieDetail.tsx   # Individual movie page with rating widget
  components/
    MovieCard.tsx     # Reusable movie card with star rating
    RatingStars.tsx   # Interactive 1–5 star widget
    Navbar.tsx        # Global navigation
backend/src/
  routes/
    movies.ts         # GET /movies, /movies/trending, /movies/:id, /genres
    ratings.ts        # GET/POST /ratings, DELETE /ratings/:id, GET /stats
    recommendations.ts  # GET /recommendations (the AI engine)
  data/
    movies.ts         # Catalog of 30 films with genres, descriptions, ratings
api-spec/
  openapi.yaml        # Full OpenAPI 3.1 specification

API Endpoints
Method	Path	Description
GET	/api/movies	List all movies (supports search, genre, sort params)
GET	/api/movies/trending	Top-rated movies by community score
GET	/api/movies/:id	Single movie details
GET	/api/genres	All available genres
GET	/api/ratings	Current user's ratings
POST	/api/ratings	Rate a movie { movieId, rating }
DELETE	/api/ratings/:movieId	Remove a rating
GET	/api/recommendations	Personalized recommendations
GET	/api/stats	User stats (avg rating, favorite genre, top films)
Running Locally
Prerequisites: Node.js 18+, pnpm

# Install dependencies
pnpm install
# Start the API server (port 8080)
pnpm --filter @workspace/api-server run dev
# Start the frontend (separate terminal)
pnpm --filter @workspace/movie-recommender run dev

Based On
This project was inspired by the SVD-based movie recommender described in:

Building a Movie Recommender Web App from Scratch with SVD and Flask (Parts 1 & 2)

Key modifications made:

Replaced Flask with a Node.js/Express REST API
Replaced SVD (matrix factorization) with content-based filtering using genre preference vectors
Built a full interactive React GUI instead of a minimal HTML interface
Added real-time rating updates, transparent recommendation reasons, and personal stats
References
Riasat, H., Akram, S., Aqeel, M., Iqbal, M. W., Hamid, K., & Rafiq, S. (2023). Enhancing software quality through usability experience and HCI design principles. vol, 42, 46–75.

Stray, J., Halevy, A., Assar, P., Hadfield-Menell, D., Boutilier, C., Ashar, A., Bakalar, C., Beattie, L., Ekstrand, M., & Leibowicz, C. (2022). Building human values into recommender systems: An interdisciplinary synthesis. ACM Transactions on Recommender Systems.

Xu, W., Dainoff, M. J., Ge, L., & Gao, Z. (2023). Transitioning to human interaction with AI systems: New challenges and opportunities for HCI professionals to enable human-centered AI. International Journal of Human–Computer Interaction, 39(3), 494–518.
