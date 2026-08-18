import { useNavigate } from 'react-router-dom';
import { Play, Grid3X3 } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate('/movies');
  };

  const handleBrowseGenres = () => {
    navigate('/genres');
  };

  return (
    <section className="hero">
      <div className="hero-background">
        <img src="/images/filmzie-hero.png" alt="FILMZIE Hero" className="hero-image" />
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">Discover. Watch. Enjoy.</h1>
          <p className="hero-subtitle">Explore thousands of movies, series, and personalized recommendations.</p>
        </div>

        <div className="hero-buttons">
          <button className="hero-btn primary" onClick={handleExplore}>
            <Play size={20} />
            Explore Movies
          </button>
          <button className="hero-btn secondary" onClick={handleBrowseGenres}>
            <Grid3X3 size={20} />
            Browse Genres
          </button>
        </div>
      </div>
    </section>
  );
}
