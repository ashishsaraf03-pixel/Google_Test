import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-marsh-blue/10 dark:border-slate-800 bg-marsh-blue dark:bg-slate-900 px-6 sm:px-10 py-3 sticky top-0 z-50 shadow-md">
      <div className="flex items-center gap-4 text-white">
        <button className="flex items-center justify-center p-2 rounded hover:bg-white/10 text-white/80 transition-colors">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <Link to="/" className="flex items-center gap-3">
          <div className="size-8 text-white">
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z"></path>
            </svg>
          </div>
          <h2 className="text-white text-xl font-bold leading-tight tracking-tight uppercase">
            MARSH <span className="font-light border-l border-white/30 ml-2 pl-3">DocIngest</span>
          </h2>
        </Link>
      </div>

      <div className="flex flex-1 justify-end gap-6 items-center">
        <label className="flex flex-col min-w-40 h-10 max-w-md w-full">
          <div className="flex w-full flex-1 items-stretch rounded-full bg-white/10 border border-white/20 h-full overflow-hidden focus-within:ring-2 focus-within:ring-marsh-accent focus-within:border-marsh-accent transition-all">
            <div className="text-white/60 flex border-none items-center justify-center pl-4">
              <span className="material-symbols-outlined text-xl">search</span>
            </div>
            <input
              className="flex w-full min-w-0 flex-1 border-none bg-transparent text-white focus:ring-0 h-full placeholder:text-white/60 px-4 pl-2 text-sm focus:outline-none"
              placeholder="Search extractions..."
            />
          </div>
        </label>

        <div className="flex gap-2 relative">
          <Link to="/dictionaries" className="flex items-center justify-center rounded-full h-10 w-10 bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors" title="Settings / Dictionaries">
            <span className="material-symbols-outlined">settings</span>
          </Link>
          <div className="relative">
            <button className="flex items-center justify-center rounded-full h-10 w-10 bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-colors relative z-10">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2.5 right-2.5 size-2 bg-marsh-accent rounded-full border-2 border-marsh-blue"></span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 pl-4 border-l border-white/20">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-white">Simran Kathuria</p>
            <p className="text-[10px] text-white/70 uppercase tracking-wider">Admin</p>
          </div>
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-white/50 bg-gray-500">
             {/* Placeholder for avatar */}
          </div>
        </div>
      </div>
    </header>
  );
}
