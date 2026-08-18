import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies as allMovies } from '../data/movies';
import { Heart, ThumbsDown, Play, ArrowLeft } from 'lucide-react';
import './MovieDetailsPage.css';

export default function MovieDetailsPage({
  userState,
  onViewMovie,
  onAddToMyList,
  onLike,
  onDislike,
  onSetWatchProgress,
}) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showTrailerModal, setShowTrailerModal] = useState(false);
  const [isWatching, setIsWatching] = useState(false);

  const movie = allMovies.find((m) => m.id === id);

  useEffect(() => {
    if (movie) {
      onViewMovie(movie.id);
    }
  }, [movie, onViewMovie]);

  if (!movie) {
    return (
      <div className="movie-details-error">
        <h1>Movie not found</h1>
        <button onClick={() => navigate('/')} className="back-btn">
          ← Back to Home
        </button>
      </div>
    );
  }

  const isLiked = userState.likes.includes(movie.id);
  const isDisliked = userState.dislikes.includes(movie.id);
  const isInMyList = userState.myList.includes(movie.id);
  const watchProgress = userState.watchProgress[movie.id]?.progress || 0;

  const handleWatch = () => {
    setIsWatching(true);
    const interval = setInterval(() => {
      onSetWatchProgress(movie.id, Math.min(watchProgress + 5, 95));
    }, 2000);

    setTimeout(() => {
      clearInterval(interval);
      setIsWatching(false);
    }, 15000);
  };

  const handleTrailer = () => {
    setShowTrailerModal(true);
  };

  return (
    <div className="movie-details-page">
      {/* Hero Background */}
      <div
        className="details-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.7)), url(${movie.poster})`,
        }}
      >
        <button className="back-button" onClick={() => navigate(-1)}>
          <ArrowLeft size={24} />
          Back
        </button>
      </div>

      {/* Content Container */}
      <div className="details-container">
        <div className="details-content">
          {/* Poster */}
          <div className="details-poster">
            <img src={movie.poster} alt={movie.title} className="poster-image" />
          </div>

          {/* Info */}
          <div className="details-info">
            <h1 className="movie-title-detail">{movie.title}</h1>

            <div className="movie-meta-detail">
              <span className="rating-badge-large">{movie.rating.toFixed(1)} ★</span>
              <span className="year">{movie.releaseYear}</span>
              <span className="release-date">{movie.releaseDate}</span>
            </div>

            <div className="movie-tags-detail">
              <span className="tag genre-tag">{movie.genre}</span>
              <span className="tag language-tag">{movie.language}</span>
            </div>

            <p className="movie-description-detail">{movie.description}</p>

            {/* Cast */}
            <div className="cast-section">
              <h3>Cast</h3>
              <div className="cast-list">
                {movie.cast.map((actor, idx) => (
                  <span key={idx} className="cast-member">
                    {actor}
                  </span>
                ))}
              </div>
            </div>

            {/* Watch Progress */}
            {watchProgress > 0 && (
              <div className="watch-progress-section">
                <p>Watch Progress: {watchProgress}%</p>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${watchProgress}%` }}></div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="action-buttons">
              <button className="action-btn primary" onClick={handleWatch} disabled={isWatching}>
                <Play size={20} fill="currentColor" />
                {isWatching ? 'Watching...' : 'Watch'}
              </button>

              <button className="action-btn secondary" onClick={handleTrailer}>
                Play Trailer
              </button>

              <button
                className={`action-btn icon-btn ${isInMyList ? 'active' : ''}`}
                onClick={() => onAddToMyList(movie.id)}
                title="Add to My List"
              >
                <span>+</span> {isInMyList ? 'In My List' : 'Add to List'}
              </button>

              <button
                className={`action-btn icon-btn ${isLiked ? 'active' : ''}`}
                onClick={() => onLike(movie.id)}
                title="Like this movie"
              >
                <Heart size={20} fill={isLiked ? 'currentColor' : 'none'} />
              </button>

              <button
                className={`action-btn icon-btn ${isDisliked ? 'active' : ''}`}
                onClick={() => onDislike(movie.id)}
                title="Not for me"
              >
                <ThumbsDown size={20} fill={isDisliked ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailerModal && (
        <div className="trailer-modal" onClick={() => setShowTrailerModal(false)}>
          <div className="trailer-container" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowTrailerModal(false)}>
              ✕
            </button>
            <iframe
              width="100%"
              height="100%"
              src={`${movie.trailerUrl.replace('watch?v=', 'embed/')}`}
              title={`${movie.title} Trailer`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}
