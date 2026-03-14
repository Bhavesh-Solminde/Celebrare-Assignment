import React, { memo } from 'react';

const PhotoCard = memo(({ photo, isFavourite, onToggleFavourite, index }) => {
  return (
    <div 
      className="group flex flex-col gap-3 animate-fade-in delay-loader opacity-0"
      style={{ '--index': index }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-brand-surface">
        {/* The image itself */}
        <img
          src={photo.download_url}
          alt={`Photograph by ${photo.author}`}
          loading="lazy"
          className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Subtle overlay gradient on hover for better button visibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Heart button */}
        <button
          onClick={() => onToggleFavourite(photo.id)}
          className={`absolute bottom-4 right-4 p-2.5 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 ease-out transform
            ${isFavourite 
                ? 'bg-brand-bg/80 border border-brand-red/30' 
                : 'bg-brand-bg/40 border border-white/10 opacity-0 group-hover:opacity-100 hover:bg-brand-bg/60 translate-y-2 group-hover:translate-y-0'}
            `}
          aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
        >
          <svg
            className={`w-5 h-5 transition-colors duration-300 ${isFavourite ? 'text-brand-red animate-like' : 'text-white'}`}
            fill={isFavourite ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={isFavourite ? 1 : 1.5}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>

      {/* Metadata */}
      <div className="px-1 flex justify-between items-start">
        <p className="font-sans font-medium text-sm text-brand-text tracking-wide uppercase">
          {photo.author}
        </p>
        <span className="text-[10px] text-brand-muted font-mono tracking-widest mt-0.5">
          NO. {photo.id.padStart(3, '0')}
        </span>
      </div>
    </div>
  );
});

PhotoCard.displayName = 'PhotoCard';
export default PhotoCard;
