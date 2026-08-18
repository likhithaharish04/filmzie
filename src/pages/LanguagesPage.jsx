import { useState } from 'react';
import { movies, languageOptions } from '../data/movies';
import MovieCard from '../components/MovieCard';
import './LanguagesPage.css';

export default function LanguagesPage({
  userState,
  onViewMovie,
  onAddToMyList,
  onLike,
  onDislike,
  onUpdatePreferences,
}) {
  const [selectedLanguage, setSelectedLanguage] = useState(null);

  const languageMovies = selectedLanguage ? movies.filter((m) => m.language === selectedLanguage) : [];

  return (
    <div className="languages-page">
      <div className="page-header">
        <h1>Browse by Language</h1>
        <p>Explore movies in your preferred language</p>
      </div>

      {selectedLanguage ? (
        <div className="language-detail">
          <div className="language-header">
            <button className="back-btn" onClick={() => setSelectedLanguage(null)}>
              ← Back to Languages
            </button>
            <h2>{selectedLanguage}</h2>
            <p>{languageMovies.length} movies</p>
          </div>

          <div className="movies-grid">
            {languageMovies.map((movie) => (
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
        <div className="languages-list">
          {languageOptions.map((language) => {
            const count = movies.filter((m) => m.language === language).length;
            return (
              <button
                key={language}
                className="language-item"
                onClick={() => setSelectedLanguage(language)}
              >
                <div className="language-item-content">
                  <h3>{language}</h3>
                  <p>{count} movies</p>
                </div>
                <span className="language-arrow">→</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
