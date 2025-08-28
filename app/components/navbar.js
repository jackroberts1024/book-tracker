'use client';
import { useState } from 'react';
import Link from 'next/link';
import theme from '../theme';

const colors = theme.scales[theme.name];

export default function Navbar() {
  const [isBrowseOpen, setIsBrowseOpen] = useState(false);

  return (
    <nav className={`bg-[${theme.scales.brand[500]}] text-white shadow-sm`}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Left: Brand & Links */}
        <div className="flex items-center space-x-8">
          <Link href="/" className="text-2xl font-semibold text-blue-700 flex items-center space-x-2">
            📚 <span>Libro</span>
          </Link>
          <div className="space-x-4 text-sm font-medium text-gray-700 hidden md:flex items-center">
            <Link href="/style-guide" className="hover:text-blue-600 transition">Style Guide</Link>
            <Link href="/" className="hover:text-blue-600 transition">Home</Link>
            <Link href="/books" className="hover:text-blue-600 transition">Bookshelves</Link>
            
            {/* Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsBrowseOpen(!isBrowseOpen)}
                className="hover:text-blue-600 transition focus:outline-none"
              >
                Browse ▾
              </button>
              {isBrowseOpen && (
                <div className="absolute bg-white border rounded shadow-lg mt-2 w-40 z-50">
                  <Link href="/browse/genre" className="block px-4 py-2 text-sm hover:bg-gray-100">By Genre</Link>
                  <Link href="/browse/author" className="block px-4 py-2 text-sm hover:bg-gray-100">By Author</Link>
                </div>
              )}
            </div>

            <Link href="/communities" className="hover:text-blue-600 transition">Communities</Link>
            <Link href="/stats" className="hover:text-blue-600 transition">Stats</Link>
          </div>
        </div>

        {/* Right: Search Bar */}
        <div className="w-56 relative">
          <input
            type="text"
            placeholder="Search books or authors..."
            className="w-full px-3 py-1.5 border rounded-md border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="absolute right-2 top-1.5 text-gray-400 text-sm pointer-events-none">🔍</div>
        </div>
      </div>
    </nav>
  );
}
