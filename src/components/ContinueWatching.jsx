import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { movies as allMovies } from '../data/movies';
import './ContinueWatching.css';

export default function ContinueWatching({ userState }) {
  const continueWatchingMovies = userState.viewed
    .map((id) => ({
      ...allMovies.find((m) => m.id === id),
      progress: userState.watchProgress[id]?.progress || Math.floor(Math.random() * 85),
    }))
    .filter((m) => m.id)
    .slice(0, 5);

  if (continueWatchingMovies.length === 0) {
    return null;
  }

  return (
    <section className="continue-watching">
      <h2 className="section-title">Continue Watching</h2>

      <div className="continue-grid">
        {continueWatchingMovies.map((movie) => (
          <Link key={movie.id} to={`/movie/${movie.id}`} className="continue-card">
            <div className="continue-poster">
              <img src={movie.poster} alt={movie.title} />
              <div className="continue-overlay">
                <button className="play-btn" title="Continue watching">
                  <Play size={24} fill="currentColor" />
                </button>
              </div>
            </div>

            <div className="continue-info">
              <h3 className="continue-title">{movie.title}</h3>
              <div className="progress-container">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${movie.progress}%` }}></div>
                </div>
                <span className="progress-text">{movie.progress}% watched</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
