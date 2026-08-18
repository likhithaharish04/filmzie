import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { movies, genreOptions, languageOptions } from '../data/movies';
import { buildSearchMatches } from '../utils/recommendations';
import MovieCard from '../components/MovieCard';
import './MoviesPage.css';

export default function MoviesPage({
  userState,
  onViewMovie,
  onAddToMyList,
  onLike,
  onDislike,
  onSearch,
}) {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const genreFilter = searchParams.get('genre') || '';
  const languageFilter = searchParams.get('language') || '';

  const [selectedGenre, setSelectedGenre] = useState(genreFilter);
  const [selectedLanguage, setSelectedLanguage] = useState(languageFilter);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);

  const filteredMovies = useMemo(() => {
    let results = [...movies];

    // Apply search
    if (localSearchQuery || searchQuery) {
      const query = localSearchQuery || searchQuery;
      results = buildSearchMatches(results, query);
    }

    // Apply genre filter
    if (selectedGenre) {
      results = results.filter((m) => m.genre === selectedGenre);
    }

    // Apply language filter
    if (selectedLanguage) {
      results = results.filter((m) => m.language === selectedLanguage);
    }

    return results;
  }, [localSearchQuery, searchQuery, selectedGenre, selectedLanguage]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (localSearchQuery.trim()) {
      onSearch(localSearchQuery);
    }
  };

  return (
    <div className="movies-page">
      <div className="page-header">
        <h1>All Movies</h1>
        <p>Explore our complete collection of {movies.length} movies</p>
      </div>

      {/* Filters Section */}
      <div className="filters-container">
        <form className="search-form-page" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search movies, genres, languages..."
            value={localSearchQuery}
            onChange={(e) => setLocalSearchQuery(e.target.value)}
            className="search-input-page"
          />
          <button type="submit" className="search-btn-page">
            Search
          </button>
        </form>

        <div className="filters-group">
          <div className="filter">
            <label htmlFor="genre-select">Genre:</label>
            <select
              id="genre-select"
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="filter-select"
            >
              <option value="">All Genres</option>
              {genreOptions.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </div>

          <div className="filter">
            <label htmlFor="language-select">Language:</label>
            <select
              id="language-select"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="filter-select"
            >
              <option value="">All Languages</option>
              {languageOptions.map((language) => (
                <option key={language} value={language}>
                  {language}
                </option>
              ))}
            </select>
          </div>

          {(selectedGenre || selectedLanguage || localSearchQuery || searchQuery) && (
            <button
              className="clear-filters-btn"
              onClick={() => {
                setSelectedGenre('');
                setSelectedLanguage('');
                setLocalSearchQuery('');
              }}
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="results-info">
        <h2>
          {filteredMovies.length} {filteredMovies.length === 1 ? 'movie' : 'movies'} found
        </h2>
      </div>

      {filteredMovies.length === 0 ? (
        <div className="empty-state">
          <h3>No movies found</h3>
          <p>Try searching for another title, genre, or language.</p>
        </div>
      ) : (
        <div className="movies-grid">
          {filteredMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isLiked={userState.likes.includes(movie.id)}
              isDisliked={userState.dislikes.includes(movie.id)}
              isInMyList={userState.myList.includes(movie.id)}
              onLike={onLike}
              onDislike={onDislike}
              onAddToMyList={onAddToMyList}
            />
          ))}
        </div>
      )}
    </div>
  );
}
