export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-10">
      <h1 className="text-6xl font-bold text-cyan-400">
        DARKFLIX
      </h1>

      <p className="mt-4 text-xl text-gray-300">
        Bienvenue sur la plateforme futuriste de films.
      </p>

      <input
        type="text"
        placeholder="🔎 Rechercher un film..."
        className="mt-10 w-full p-4 rounded-2xl bg-gray-900 border border-cyan-400"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <div className="bg-gray-900 p-6 rounded-2xl border border-cyan-400">
          <h2 className="text-2xl font-bold">Interstellar</h2>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl border border-cyan-400">
          <h2 className="text-2xl font-bold">Avatar</h2>
        </div>

        <div className="bg-gray-900 p-6 rounded-2xl border border-cyan-400">
          <h2 className="text-2xl font-bold">John Wick</h2>
        </div>
      </div>
    </main>
  );
}