import { useState, useEffect } from 'react';

export function useUserState() {
  const [userState, setUserState] = useState(() => {
    const saved = localStorage.getItem('filmzie-userstate');
    return saved
      ? JSON.parse(saved)
      : {
          myList: [],
          likes: [],
          dislikes: [],
          viewed: [],
          watchProgress: {},
          preferences: { genre: {}, language: {} },
          searchHistory: [],
        };
  });

  useEffect(() => {
    localStorage.setItem('filmzie-userstate', JSON.stringify(userState));
  }, [userState]);

  const addToMyList = (movieId) => {
    setUserState((prev) => ({
      ...prev,
      myList: prev.myList.includes(movieId)
        ? prev.myList.filter((id) => id !== movieId)
        : [...prev.myList, movieId],
    }));
  };

  const likeMovie = (movieId) => {
    setUserState((prev) => ({
      ...prev,
      likes: prev.likes.includes(movieId)
        ? prev.likes.filter((id) => id !== movieId)
        : [...prev.likes, movieId],
      dislikes: prev.dislikes.filter((id) => id !== movieId),
    }));
  };

  const dislikeMovie = (movieId) => {
    setUserState((prev) => ({
      ...prev,
      dislikes: prev.dislikes.includes(movieId)
        ? prev.dislikes.filter((id) => id !== movieId)
        : [...prev.dislikes, movieId],
      likes: prev.likes.filter((id) => id !== movieId),
    }));
  };

  const viewMovie = (movieId) => {
    setUserState((prev) => ({
      ...prev,
      viewed: prev.viewed.includes(movieId)
        ? prev.viewed
        : [movieId, ...prev.viewed],
    }));
  };

  const setWatchProgress = (movieId, progress) => {
    setUserState((prev) => ({
      ...prev,
      watchProgress: {
        ...prev.watchProgress,
        [movieId]: { progress, timestamp: new Date().toISOString() },
      },
    }));
  };

  const updatePreferences = (newPrefs) => {
    setUserState((prev) => ({
      ...prev,
      preferences: newPrefs,
    }));
  };

  const addSearchHistory = (query) => {
    setUserState((prev) => ({
      ...prev,
      searchHistory: [query, ...prev.searchHistory].slice(0, 10),
    }));
  };

  return {
    userState,
    addToMyList,
    likeMovie,
    dislikeMovie,
    viewMovie,
    setWatchProgress,
    updatePreferences,
    addSearchHistory,
  };
}
