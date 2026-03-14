import React from 'react';
import Gallery from './components/Gallery';

function App() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-brand-red selection:text-white">
      {/* Header */}
      <header className="w-full py-10 px-6 md:px-12 border-b border-brand-border flex flex-col items-center justify-center text-center sticky top-0 bg-brand-bg/80 backdrop-blur-xl z-10 transition-all">
        <h1 className="text-4xl md:text-5xl font-serif tracking-tight text-brand-text mb-2">
          Celebrare
        </h1>
        <p className="text-sm text-brand-muted tracking-[0.2em] uppercase font-mono">
          Selected Photographic Works
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <Gallery />
      </main>

      {/* Minimal Footer */}
      <footer className="w-full py-8 text-center border-t border-brand-border mt-auto">
        <p className="text-xs text-brand-muted font-mono tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Lumina. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
