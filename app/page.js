import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-yellow-50">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mb-8">
          <div className="w-32 h-32 bg-red-500 rounded-full flex items-center justify-center shadow-2xl">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
              <div className="w-16 h-16 bg-red-500 rounded-full"></div>
            </div>
          </div>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4 font-press-start">
          Pokémon Data Explorer
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl">
          Browse, search, and explore the world of Pokémon
        </p>
        <Link
          href="/poke"
          className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
        >
          Explore Pokédex →
        </Link>
      </div>

      {/* Feature Cards */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">🔍</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Browse 1000+ Pokémon</h3>
            <p className="text-gray-600">Discover every Pokémon with our comprehensive database</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Detailed Stats & Types</h3>
            <p className="text-gray-600">Get in-depth information about abilities, types, and characteristics</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">🏷️</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Type-Specific Information</h3>
            <p className="text-gray-600">Explore Pokémon by type with specialized insights and data</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-500">
        <p>Built with ❤️ for Pokémon enthusiasts</p>
      </footer>
    </div>
  );
}
