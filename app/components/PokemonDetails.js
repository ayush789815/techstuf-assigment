import Image from 'next/image';

export default function PokemonDetails({
  selectedPokemon,
  pokemonDetails,
  typeData,
  typeLoading,
  activeTab,
  onTabChange,
  loading,
  error
}) {
  if (!selectedPokemon) {
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-8 text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Pokémon</h3>
          <p className="text-gray-600">Click on a Pokémon from the list to view its details</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6">
          <div className="animate-pulse">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-24 h-24 bg-gray-200 rounded-full"></div>
              <div>
                <div className="h-6 bg-gray-200 rounded w-32 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-24"></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
              <div className="h-4 bg-gray-200 rounded w-4/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6">
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl text-red-500">!</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Unable to load details</h3>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="p-6">
        <div className="flex items-center space-x-4 mb-6">
          <Image
            src={pokemonDetails?.sprites?.front_default || '/placeholder-pokemon.png'}
            alt={selectedPokemon.name}
            width={96}
            height={96}
            className="w-24 h-24 bg-gray-100 rounded-full object-contain"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-900 capitalize">{selectedPokemon.name}</h2>
            <p className="text-gray-600">#{pokemonDetails?.id?.toString().padStart(3, '0')}</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex space-x-2">
            {pokemonDetails?.types?.map((typeInfo, index) => (
              <button
                key={typeInfo.type.name}
                onClick={() => onTabChange(typeInfo.type.name)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === typeInfo.type.name
                    ? 'bg-red-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {typeInfo.type.name.charAt(0).toUpperCase() + typeInfo.type.name.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {typeLoading ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4 animate-pulse">
                <div className="h-5 bg-gray-200 rounded w-24 mb-3"></div>
                <div className="h-8 bg-gray-200 rounded w-16"></div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 animate-pulse">
                <div className="h-5 bg-gray-200 rounded w-24 mb-3"></div>
                <div className="h-8 bg-gray-200 rounded w-16"></div>
              </div>
            </div>
          </div>
        ) : typeData ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Game Indices</h3>
                <p className="text-2xl font-bold text-red-500">{typeData.game_indices?.length || 0}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Total Moves</h3>
                <p className="text-2xl font-bold text-red-500">{typeData.moves?.length || 0}</p>
              </div>
            </div>
          </div>
        ) : null}

        {pokemonDetails?.stats && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Base Stats</h3>
            <div className="space-y-3">
              {pokemonDetails.stats.map((stat) => (
                <div key={stat.stat.name} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 capitalize">
                    {stat.stat.name.replace('-', ' ')}
                  </span>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-red-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-bold text-gray-900 w-8 text-right">
                      {stat.base_stat}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
