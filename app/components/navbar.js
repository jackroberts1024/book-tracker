// app/components/Navbar.js
import Link from "next/link";
import theme from "../theme";
const colors = theme.colors[theme.name];

export default function navbar() {
  return (
    <nav className={`${colors.primary} ${colors.primaryText} shadow-sm`}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Left: Brand & Links */}
        <div className="flex items-center space-x-8">
          <Link href="/" className="text-2xl font-semibold text-blue-700 flex items-center space-x-2">
            📚 <span>Libro</span>
          </Link>
          <div className="space-x-4 text-sm font-medium text-gray-700 hidden md:block">
            <Link href="/" className="hover:text-blue-600 transition">Dashboard</Link>
            <Link href="/books" className="hover:text-blue-600 transition">Library</Link>
            <Link href="/books/new" className="hover:text-blue-600 transition">Add Book</Link>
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
