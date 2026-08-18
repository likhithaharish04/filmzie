export function buildSearchMatches(movies, query = '') {
  const cleanQuery = query.trim().toLowerCase();

  if (!cleanQuery) {
    return [];
  }

  return movies.filter((movie) => {
    const haystack = [
      movie.title,
      movie.genre,
      movie.language,
      movie.description,
      movie.cast.join(' '),
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(cleanQuery);
  });
}

export function getTrendingMovies(movies) {
  return [...movies].sort((a, b) => (b.popularity + b.rating * 5) - (a.popularity + a.rating * 5));
}

export function getPopularThisWeek(movies) {
  return [...movies].sort((a, b) => b.popularity - a.popularity).slice(0, 5);
}

export function buildRecommendations(movies, userState = {}) {
  const { myList = [], likes = [], dislikes = [], viewed = [], preferences = {} } = userState;
  const recentViewedId = viewed[0];
  const recentMovie = movies.find((movie) => movie.id === recentViewedId) || null;

  const scored = movies
    .filter((movie) => !dislikes.includes(movie.id) && !viewed.includes(movie.id))
    .map((movie) => {
      let score = movie.popularity + movie.rating * 5;

      const genreBoost = preferences.genre?.[movie.genre] || 0;
      const languageBoost = preferences.language?.[movie.language] || 0;
      score += genreBoost * 2.5;
      score += languageBoost * 2.2;

      if (recentMovie) {
        if (recentMovie.genre === movie.genre) score += 16;
        if (recentMovie.language === movie.language) score += 12;
      }

      if (myList.includes(movie.id)) score += 8;
      if (likes.includes(movie.id)) score += 18;

      return { movie, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored.map((item) => item.movie).slice(0, 8);
}

export function buildBecauseYouWatched(movies, userState = {}) {
  const { viewed = [], preferences = {} } = userState;
  const recentId = viewed[0];
  const recentMovie = movies.find((movie) => movie.id === recentId) || null;

  if (!recentMovie) {
    return getTrendingMovies(movies).slice(0, 6);
  }

  const candidates = movies.filter((movie) => movie.id !== recentId && !viewed.includes(movie.id));

  return candidates
    .map((movie) => {
      let score = 0;

      if (movie.genre === recentMovie.genre) score += 25;
      if (movie.language === recentMovie.language) score += 18;
      if (movie.cast.some((actor) => recentMovie.cast.includes(actor))) score += 12;
      score += (preferences.genre?.[movie.genre] || 0) * 2;
      score += (preferences.language?.[movie.language] || 0) * 1.8;
      score += movie.popularity * 0.2;

      return { movie, score };
    })
    .sort((a, b) => b.score - a.score)
    .map((item) => item.movie)
    .slice(0, 6);
}

export function applyPreferenceChange(preferences, movie, action) {
  const next = {
    genre: { ...(preferences.genre || {}) },
    language: { ...(preferences.language || {}) },
  };

  const gains = {
    search: 1,
    open: 1,
    watch: 2,
    mylist: 2,
    like: 3,
    dislike: -5,
  };

  const value = gains[action] ?? 0;

  next.genre[movie.genre] = (next.genre[movie.genre] || 0) + value;
  next.language[movie.language] = (next.language[movie.language] || 0) + value;

  return next;
}
