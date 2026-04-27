import Link from 'next/link';

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="sticky top-0 bg-white shadow-sm border-b border-gray-200 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-red-500 font-press-start">
            Pokémon Data Explorer
          </Link>
          <div className="flex-1 max-w-md mx-8">
            <input
              type="text"
              placeholder="Search all Pokémon..."
              className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 flex gap-8">
        <div className="flex-1">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Pokémon List</h1>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-900">Sr. Number</th>
                      <th scope="col" className="text-left py-3 px-4 font-semibold text-gray-900">Pokémon</th>
                      <th scope="col" className="w-10">
                        <span className="sr-only">Action</span>
                      </th>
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

            <div className="bg-gray-50 px-6 py-4 flex items-center justify-between">
              <div className="w-20 h-10 bg-gray-200 rounded-lg"></div>
              <div className="w-24 h-10 bg-gray-200 rounded-lg"></div>
              <div className="w-16 h-10 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>

        <div className="w-96">
          <div className="bg-white rounded-2xl shadow-lg p-6 animate-pulse">
            <div className="w-32 h-32 bg-gray-200 rounded-xl mx-auto mb-4"></div>
            <div className="h-6 bg-gray-200 rounded mb-4"></div>
            <div className="flex gap-2 mb-4">
              <div className="h-8 bg-gray-200 rounded-full flex-1"></div>
              <div className="h-8 bg-gray-200 rounded-full flex-1"></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-20 bg-gray-200 rounded-lg"></div>
              <div className="h-20 bg-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
