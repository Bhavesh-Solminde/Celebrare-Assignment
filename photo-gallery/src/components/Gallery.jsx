import React, { useState, useReducer, useEffect, useCallback, useMemo } from 'react';
import { useFetchPhotos } from '../hooks/useFetchPhotos';
import { favouritesReducer, initFavourites } from '../reducers/favouritesReducer';
import SearchBar from './SearchBar';
import PhotoCard from './PhotoCard';

export default function Gallery() {
  const { photos, loading, error } = useFetchPhotos();
  
  // Lazy initializer for useReducer
  const [favourites, dispatch] = useReducer(favouritesReducer, null, initFavourites);

  // Sync favourites to localStorage
  useEffect(() => {
    localStorage.setItem('favourites', JSON.stringify(favourites));
  }, [favourites]);

  const [searchQuery, setSearchQuery] = useState('');

  // 7. useCallback for the search change handler
  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value);
  }, []);

  // 7. useMemo for computing the filtered photo list
  const filteredPhotos = useMemo(() => {
    if (!searchQuery.trim()) return photos;
    const lowerQuery = searchQuery.toLowerCase();
    return photos.filter(photo => 
      photo.author.toLowerCase().includes(lowerQuery)
    );
  }, [photos, searchQuery]);

  const handleToggleFavourite = useCallback((photoId) => {
    dispatch({ type: 'TOGGLE_FAVOURITE', payload: photoId });
  }, []);

  // Loading State
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 space-y-4">
        <div className="w-8 h-8 rounded-full border-2 border-brand-border border-t-brand-red animate-spin"></div>
        <p className="text-brand-muted font-mono tracking-widest text-sm uppercase">Loading Catalog...</p>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-32 space-y-4 text-center px-4">
        <div className="w-12 h-12 rounded-full bg-brand-red/10 flex items-center justify-center mb-4">
          <svg className="w-6 h-6 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 className="text-xl font-serif text-brand-text">Unable to load gallery</h3>
        <p className="text-brand-muted max-w-md">{error}</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <SearchBar searchQuery={searchQuery} onSearchChange={handleSearchChange} />
      
      {/* Empty State message if search returns no results */}
      {filteredPhotos.length === 0 && !loading && !error ? (
        <div className="text-center py-20 px-4 mt-8 bg-brand-surface rounded border border-brand-border border-dashed">
          <p className="text-brand-text font-serif text-2xl mb-2">No matches found</p>
          <p className="text-brand-muted">Try adjusting your search for "{searchQuery}".</p>
          <button 
            onClick={() => setSearchQuery('')}
            className="mt-6 px-6 py-2 bg-brand-border hover:bg-brand-surface-hover text-brand-text rounded-full transition-colors text-sm font-medium tracking-wide uppercase"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredPhotos.map((photo, index) => (
            <PhotoCard 
              key={photo.id}
              photo={photo}
              index={index}
              isFavourite={favourites.includes(photo.id)}
              onToggleFavourite={handleToggleFavourite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
