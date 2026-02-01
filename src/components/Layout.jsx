import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Layout() {
  const { toggleTheme } = useTheme();

  // Screen 2 has its own toggle, but we can have a global one or suppress it there.
  // For now, I'll add a global one in bottom-left to avoid collision with Screen 2's bottom-right.

  return (
    <div className="min-h-screen font-sans bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <DevNav />
      <Outlet />

      <div className="fixed bottom-6 left-6 z-50">
        <button
            onClick={toggleTheme}
            className="p-3 rounded-full bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-accent"
            title="Toggle Theme"
        >
            <span className="material-symbols-outlined block dark:hidden">dark_mode</span>
            <span className="material-symbols-outlined hidden dark:block">light_mode</span>
        </button>
      </div>
    </div>
  );
}

function DevNav() {
    return (
        <nav className="fixed top-0 left-1/2 -translate-x-1/2 z-[100] bg-slate-900/90 text-white px-6 py-2 rounded-b-xl text-xs font-medium flex gap-6 backdrop-blur-md shadow-lg border border-slate-700 opacity-0 hover:opacity-100 transition-opacity duration-300">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
            <Link to="/dictionary" className="hover:text-accent transition-colors">Dictionary</Link>
            <Link to="/config" className="hover:text-accent transition-colors">Config</Link>
            <Link to="/dashboard" className="hover:text-accent transition-colors">Dashboard</Link>
            <Link to="/review" className="hover:text-accent transition-colors">Review</Link>
        </nav>
    )
}
