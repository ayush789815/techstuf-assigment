export default function PokemonTable({ pokemon, selectedPokemon, onSelect, loading, error }) {
  const getPokemonId = (url) => {
    if (!url) return '--';
    return url.split('/').filter(Boolean).pop() || '--';
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Pokémon List</h1>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Sr. Number</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Pokémon</th>
                  <th className="w-10"></th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 20 }, (_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="py-4 px-4">
                      <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="h-4 bg-gray-200 rounded w-24"></div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="w-5 h-5 bg-gray-200 rounded"></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Pokémon List</h1>
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl text-red-500">!</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Unable to load Pokémon</h3>
            <p className="text-gray-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Pokémon List</h1>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Sr. Number</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Pokémon</th>
                <th className="w-10"></th>
              </tr>
            </thead>
            <tbody>
              {pokemon.map((poke) => {
                const id = getPokemonId(poke.url);
                const isSelected = selectedPokemon?.name === poke.name;
                return (
                  <tr
                    key={poke.name}
                    className={`hover:bg-red-50 cursor-pointer transition-all duration-200 hover:shadow-sm ${
                      isSelected ? 'bg-red-50 border-l-4 border-red-500' : ''
                    }`}
                    onClick={() => onSelect(poke)}
                  >
                    <td className="py-4 px-4">
                      <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {id}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-semibold text-gray-900 capitalize">{poke.name}</span>
                    </td>
                    <td className="py-4 px-4">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}