import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';
import './MovieRow.css';

export default function MovieRow({
  title,
  movies,
  userState,
  onLike,
  onDislike,
  onAddToMyList,
  showNumbers = false,
}) {
  const scrollContainerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const handleScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (movies.length === 0) {
    return null;
  }

  return (
    <section className="movie-row">
      <h2 className="row-title">{title}</h2>

      <div className="row-container">
        {showLeftArrow && (
          <button className="scroll-arrow left" onClick={() => scroll('left')} aria-label="Scroll left">
            <ChevronLeft size={24} />
          </button>
        )}

        <div className="movies-scroll" ref={scrollContainerRef} onScroll={handleScroll}>
          <div className="movies-track">
            {movies.map((movie, index) => (
              <div key={movie.id} className="movie-card-wrapper">
                {showNumbers && <div className="card-number">{String(index + 1).padStart(2, '0')}</div>}
                <MovieCard
                  movie={movie}
                  isLiked={userState.likes.includes(movie.id)}
                  isDisliked={userState.dislikes.includes(movie.id)}
                  isInMyList={userState.myList.includes(movie.id)}
                  onLike={onLike}
                  onDislike={onDislike}
                  onAddToMyList={onAddToMyList}
                />
              </div>
            ))}
          </div>
        </div>

        {showRightArrow && (
          <button className="scroll-arrow right" onClick={() => scroll('right')} aria-label="Scroll right">
            <ChevronRight size={24} />
          </button>
        )}
      </div>
    </section>
  );
}
