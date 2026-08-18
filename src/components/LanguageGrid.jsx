import { Link } from 'react-router-dom';
import './LanguageGrid.css';

export default function LanguageGrid({ languages }) {
  return (
    <section className="language-grid">
      <h2 className="section-title">Browse by Language</h2>

      <div className="languages-container">
        {languages.map((language) => (
          <Link key={language} to={`/movies?language=${language}`} className="language-card">
            <h3 className="language-name">{language}</h3>
            <span className="language-arrow">→</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
