import { useState } from 'react';
import { movies, genreOptions } from '../data/movies';
import MovieCard from '../components/MovieCard';
import './GenresPage.css';

export default function GenresPage({
  userState,
  onViewMovie,
  onAddToMyList,
  onLike,
  onDislike,
  onUpdatePreferences,
}) {
  const [selectedGenre, setSelectedGenre] = useState(null);

  const genreMovies = selectedGenre ? movies.filter((m) => m.genre === selectedGenre) : [];

  return (
    <div className="genres-page">
      <div className="page-header">
        <h1>Browse by Genre</h1>
        <p>Explore movies organized by their genre</p>
      </div>

      {selectedGenre ? (
        <div className="genre-detail">
          <div className="genre-header">
            <button className="back-btn" onClick={() => setSelectedGenre(null)}>
              ← Back to Genres
            </button>
            <h2>{selectedGenre}</h2>
            <p>{genreMovies.length} movies</p>
          </div>

          <div className="movies-grid">
            {genreMovies.map((movie) => (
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
        </div>
      ) : (
        <div className="genres-list">
          {genreOptions.map((genre) => {
            const count = movies.filter((m) => m.genre === genre).length;
            return (
              <button
                key={genre}
                className="genre-item"
                onClick={() => setSelectedGenre(genre)}
              >
                <div className="genre-item-content">
                  <h3>{genre}</h3>
                  <p>{count} movies</p>
                </div>
                <span className="genre-arrow">→</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
