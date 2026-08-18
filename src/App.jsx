import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { useUserState } from './hooks/useUserState';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MoviesPage from './pages/MoviesPage';
import GenresPage from './pages/GenresPage';
import LanguagesPage from './pages/LanguagesPage';
import MyListPage from './pages/MyListPage';
import MovieDetailsPage from './pages/MovieDetailsPage';
import './App.css';

function AppContent() {
  const { userState, addToMyList, likeMovie, dislikeMovie, viewMovie, setWatchProgress, updatePreferences, addSearchHistory } = useUserState();

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                userState={userState}
                onViewMovie={viewMovie}
                onAddToMyList={addToMyList}
                onLike={likeMovie}
                onDislike={dislikeMovie}
                onUpdatePreferences={updatePreferences}
                onSearch={addSearchHistory}
              />
            }
          />
          <Route
            path="/movies"
            element={
              <MoviesPage
                userState={userState}
                onViewMovie={viewMovie}
                onAddToMyList={addToMyList}
                onLike={likeMovie}
                onDislike={dislikeMovie}
                onSearch={addSearchHistory}
              />
            }
          />
          <Route
            path="/genres"
            element={
              <GenresPage
                userState={userState}
                onViewMovie={viewMovie}
                onAddToMyList={addToMyList}
                onLike={likeMovie}
                onDislike={dislikeMovie}
                onUpdatePreferences={updatePreferences}
              />
            }
          />
          <Route
            path="/languages"
            element={
              <LanguagesPage
                userState={userState}
                onViewMovie={viewMovie}
                onAddToMyList={addToMyList}
                onLike={likeMovie}
                onDislike={dislikeMovie}
                onUpdatePreferences={updatePreferences}
              />
            }
          />
          <Route
            path="/my-list"
            element={
              <MyListPage
                userState={userState}
                onViewMovie={viewMovie}
                onAddToMyList={addToMyList}
                onLike={likeMovie}
                onDislike={dislikeMovie}
              />
            }
          />
          <Route
            path="/movie/:id"
            element={
              <MovieDetailsPage
                userState={userState}
                onViewMovie={viewMovie}
                onAddToMyList={addToMyList}
                onLike={likeMovie}
                onDislike={dislikeMovie}
                onSetWatchProgress={setWatchProgress}
              />
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}
