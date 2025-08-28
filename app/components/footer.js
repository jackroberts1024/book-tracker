// app/components/Footer.js
import Link from "next/link";
import theme from "../theme";
const colors = theme.scales[theme.name];

export default function Footer() {
  return (
    <footer className={`bg-[${theme.scales.brand[500]}] text-white shadow-sm`}>
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
        <div>
          © {new Date().getFullYear()} BookTracker. Built by You.
        </div>
        <div className="flex space-x-4 mt-2 md:mt-0">
          <Link href="/privacy" className="hover:text-blue-600 transition">Privacy</Link>
          <Link href="/terms" className="hover:text-blue-600 transition">Terms</Link>
          <a href="https://github.com/jackroberts1024/book-tracker" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition">
            GitHub
          </a>
          <Link href="/patreon" className="hover:text-blue-600 transition">Patreon</Link>
        </div>
      </div>
    </footer>
  );
}
