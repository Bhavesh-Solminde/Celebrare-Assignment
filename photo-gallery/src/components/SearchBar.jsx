import React from 'react';

export default function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div className="relative w-full max-w-xl mx-auto mb-16">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        <svg className="w-5 h-5 text-brand-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input
        type="text"
        value={searchQuery}
        onChange={onSearchChange}
        placeholder="Search by author name..."
        className="w-full pl-12 pr-4 py-4 bg-brand-surface border border-brand-border text-brand-text placeholder-brand-muted rounded-full focus:outline-none focus:border-brand-text focus:ring-1 focus:ring-brand-text transition-all shadow-sm group-hover:shadow-md"
      />
      <div className="absolute inset-x-0 -bottom-px mx-auto h-px w-3/4 bg-gradient-to-r from-transparent via-brand-border to-transparent opacity-50 pointer-events-none"></div>
    </div>
  );
}
