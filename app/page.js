// app/page.js
'use client';
import theme from './theme';

const colors = theme.scale[theme.name];

export default function Home() {
  return (
    <main className={`${colors.background} min-h-screen p-6`}>
      <div className="max-w-6xl mx-auto flex gap-6">
        {/* Feed (center) */}
        <div className="flex-1">
          {/* Announcement */}
          <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 mb-4 rounded">
            <p className="font-semibold">🚧 In Progress:</p>
            <p>Building out the book tracking dashboard — follow along!</p>
          </div>

          {/* Book News */}
          <section className="mb-6">
            <h2 className="text-xl font-semibold mb-2">📚 Book News</h2>
            <div className="bg-white p-4 rounded shadow-sm">
              <p>Latest updates from the book world go here...</p>
            </div>
          </section>

          {/* Friends' Accomplishments */}
          <section>
            <h2 className="text-xl font-semibold mb-2">🎉 Friends’ Accomplishments</h2>
            <div className="bg-white p-4 rounded shadow-sm">
              <p>See what your friends are reading or finishing!</p>
            </div>
          </section>
        </div>

        {/* Sidebar (right) */}
        <aside className="w-72 space-y-6">
          {/* Currently Reading */}
          <section>
            <h2 className="text-lg font-semibold mb-2">📖 Currently Reading</h2>
            <div className="bg-white p-4 rounded shadow-sm">
              <p>Your current reads show up here.</p>
            </div>
          </section>

          {/* Recommendations */}
          <section>
            <h2 className="text-lg font-semibold mb-2">✨ Recommendations</h2>
            <div className="bg-white p-4 rounded shadow-sm">
              <p>Recommended books based on your activity.</p>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
