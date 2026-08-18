import { Link } from 'react-router-dom';
import './GenreGrid.css';

const genreColors = {
  Action: '#e74c3c',
  Comedy: '#f39c12',
  Horror: '#8b0000',
  'Sci-Fi': '#3498db',
  Drama: '#9b59b6',
  Romance: '#e91e63',
};

export default function GenreGrid({ genres }) {
  return (
    <section className="genre-grid">
      <h2 className="section-title">Browse by Genre</h2>

      <div className="genres-container">
        {genres.map((genre) => (
          <Link key={genre} to={`/movies?genre=${genre}`} className="genre-card" style={{ background: `linear-gradient(135deg, ${genreColors[genre]}, rgba(139, 51, 51, 0.6))` }}>
            <div className="genre-content">
              <h3 className="genre-name">{genre}</h3>
              <span className="genre-arrow">→</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
