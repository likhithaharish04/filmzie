import { Heart, ThumbsDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import './MovieCard.css';

export default function MovieCard({ movie, isLiked, isDisliked, isInMyList, onLike, onDislike, onAddToMyList }) {
  const handleLike = (e) => {
    e.preventDefault();
    onLike(movie.id);
  };

  const handleDislike = (e) => {
    e.preventDefault();
    onDislike(movie.id);
  };

  const handleMyList = (e) => {
    e.preventDefault();
    onAddToMyList(movie.id);
  };

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card-link">
      <div className="movie-card">
        <div className="movie-poster-container">
          <img
            src={movie.poster}
            alt={movie.title}
            className="movie-poster"
            onError={(e) => {
              e.target.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22450%22%3E%3Crect fill=%22%23333%22 width=%22300%22 height=%22450%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2218%22 fill=%22%23999%22%3EPoster Not Found%3C/text%3E%3C/svg%3E';
            }}
          />
          <div className="movie-overlay">
            <button className="overlay-btn primary" onClick={(e) => { e.preventDefault(); handleMyList(e); }}>
              {isInMyList ? '✓ In My List' : '+ Add to My List'}
            </button>
            <div className="rating-badge">{movie.rating.toFixed(1)}</div>
          </div>
        </div>

        <div className="movie-info">
          <h3 className="movie-title">{movie.title}</h3>

          <div className="movie-meta">
            <span className="genre">{movie.genre}</span>
            <span className="year">{movie.releaseYear}</span>
          </div>

          <p className="movie-description">{movie.description.substring(0, 60)}...</p>

          <div className="movie-tags">
            <span className="language-tag">{movie.language}</span>
          </div>

          <div className="movie-actions">
            <button
              className={`action-btn like ${isLiked ? 'active' : ''}`}
              onClick={handleLike}
              title="Like this movie"
            >
              <Heart size={18} fill={isLiked ? 'currentColor' : 'none'} />
            </button>
            <button
              className={`action-btn dislike ${isDisliked ? 'active' : ''}`}
              onClick={handleDislike}
              title="Not for me"
            >
              <ThumbsDown size={18} fill={isDisliked ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
