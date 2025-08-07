export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-800 p-6">
      <h1 className="text-3xl font-bold mb-6">📚 Your Reading Dashboard</h1>

      {/* Currently Reading */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">📖 Currently Reading</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <BookCard
            title="Atomic Habits"
            author="James Clear"
            progress={65}
          />
          <BookCard
            title="1984"
            author="George Orwell"
            progress={30}
          />
          <BookCard
            title="The Lean Startup"
            author="Eric Ries"
            progress={85}
          />
        </div>
      </section>

      {/* Stats */}
      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">📊 Your Stats</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="Books Read" value="18" />
          <StatCard label="Currently Reading" value="3" />
          <StatCard label="Pages Read" value="4,250" />
          <StatCard label="Reading Streak" value="12 days" />
        </div>
      </section>

      {/* Recently Finished */}
      <section>
        <h2 className="text-xl font-semibold mb-4">✅ Recently Finished</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <BookCard
            title="Deep Work"
            author="Cal Newport"
            progress={100}
            finished
          />
          <BookCard
            title="The Alchemist"
            author="Paulo Coelho"
            progress={100}
            finished
          />
        </div>
      </section>
    </main>
  );
}

function BookCard({ title, author, progress, finished }) {
  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="text-sm text-gray-600">{author}</p>
      {finished ? (
        <p className="text-green-600 font-semibold mt-2">Finished ✔</p>
      ) : (
        <div className="mt-2">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-xs text-gray-500 mt-1">{progress}% complete</p>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="p-4 bg-white rounded shadow text-center">
      <p className="text-2xl font-bold text-blue-700">{value}</p>
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  );
}
