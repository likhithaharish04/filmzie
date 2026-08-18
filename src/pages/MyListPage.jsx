import { movies } from '../data/movies';
import MovieCard from '../components/MovieCard';
import './MyListPage.css';

export default function MyListPage({
  userState,
  onViewMovie,
  onAddToMyList,
  onLike,
  onDislike,
}) {
  const myListMovies = movies.filter((m) => userState.myList.includes(m.id));

  return (
    <div className="my-list-page">
      <div className="page-header">
        <h1>My List</h1>
        <p>{myListMovies.length} movies saved</p>
      </div>

      {myListMovies.length === 0 ? (
        <div className="empty-state">
          <h2>Your list is waiting</h2>
          <p>Save movies here so you can find them later.</p>
          <a href="/movies" className="empty-state-link">
            Explore Movies
          </a>
        </div>
      ) : (
        <div className="movies-grid">
          {myListMovies.map((movie) => (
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
