import { useEffect } from 'react';
import { movies, genreOptions, languageOptions } from '../data/movies';
import {
  buildRecommendations,
  buildBecauseYouWatched,
  getTrendingMovies,
  getPopularThisWeek,
  applyPreferenceChange,
} from '../utils/recommendations';
import Hero from '../components/Hero';
import ContinueWatching from '../components/ContinueWatching';
import MovieRow from '../components/MovieRow';
import GenreGrid from '../components/GenreGrid';
import LanguageGrid from '../components/LanguageGrid';
import './HomePage.css';

export default function HomePage({
  userState,
  onViewMovie,
  onAddToMyList,
  onLike,
  onDislike,
  onUpdatePreferences,
}) {
  const hasViewed = userState.viewed.length > 0;
  const trendingMovies = getTrendingMovies(movies).slice(0, 8);
  const recommendedMovies = buildRecommendations(movies, userState);
  const becauseYouWatchedMovies = buildBecauseYouWatched(movies, userState);
  const popularThisWeek = getPopularThisWeek(movies);

  // Update preferences when user likes/dislikes
  useEffect(() => {
    const newPrefs = userState.preferences;
    // This is handled by the recommendation engine
  }, [userState.likes, userState.dislikes]);

  return (
    <div className="home-page">
      <Hero />

      {hasViewed && <ContinueWatching userState={userState} />}

      <MovieRow
        title="Recommended for You"
        movies={recommendedMovies}
        userState={userState}
        onLike={onLike}
        onDislike={onDislike}
        onAddToMyList={onAddToMyList}
      />

      {hasViewed && (
        <MovieRow
          title="Because You Watched..."
          movies={becauseYouWatchedMovies}
          userState={userState}
          onLike={onLike}
          onDislike={onDislike}
          onAddToMyList={onAddToMyList}
        />
      )}

      <MovieRow
        title="Trending on Filmzie"
        movies={trendingMovies}
        userState={userState}
        onLike={onLike}
        onDislike={onDislike}
        onAddToMyList={onAddToMyList}
      />

      {userState.myList.length > 0 && (
        <MovieRow
          title="My List"
          movies={movies.filter((m) => userState.myList.includes(m.id)).slice(0, 8)}
          userState={userState}
          onLike={onLike}
          onDislike={onDislike}
          onAddToMyList={onAddToMyList}
        />
      )}

      <MovieRow
        title="Popular This Week"
        movies={popularThisWeek}
        userState={userState}
        onLike={onLike}
        onDislike={onDislike}
        onAddToMyList={onAddToMyList}
        showNumbers={true}
      />

      <GenreGrid genres={genreOptions} />
      <LanguageGrid languages={languageOptions} />

      <MovieRow
        title="All Movies"
        movies={movies}
        userState={userState}
        onLike={onLike}
        onDislike={onDislike}
        onAddToMyList={onAddToMyList}
      />
    </div>
  );
}
