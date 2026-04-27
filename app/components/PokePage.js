'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import PokemonTable from './PokemonTable';
import Pagination from './Pagination';
import SearchBar from './SearchBar';
import PokemonDetails from './PokemonDetails';

export const dynamic = 'force-dynamic';

export default function PokePage() {
  const [pokemon, setPokemon] = useState([]);
  const [allPokemon, setAllPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchError, setSearchError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [pokemonDetails, setPokemonDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState(null);
  const [typeData, setTypeData] = useState(null);
  const [typeLoading, setTypeLoading] = useState(false);
  const detailsRequestRef = useRef(0);
  const limit = 20;

  useEffect(() => {
    fetchPokemon(currentPage);
  }, [currentPage]);

  useEffect(() => {
    fetchAllPokemon();
  }, []);

  const fetchPokemon = async (page) => {
    setLoading(true);
    setError(null);
    try {
      const offset = (page - 1) * limit;
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
      if (!response.ok) {
        throw new Error('Failed to fetch Pokémon data');
      }
      const data = await response.json();
      setPokemon(data.results);
      setTotalPages(Math.ceil(data.count / limit));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllPokemon = async () => {
    setSearchLoading(true);
    setSearchError(null);
    try {
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=10000&offset=0');
      if (!response.ok) {
        throw new Error('Failed to fetch searchable Pokémon list');
      }
      const data = await response.json();
      setAllPokemon(data.results);
    } catch (err) {
      setSearchError(err.message);
    } finally {
      setSearchLoading(false);
    }
  };

  const fetchPokemonDetails = async (url) => {
    const requestId = ++detailsRequestRef.current;
    setDetailsLoading(true);
    setDetailsError(null);
    setPokemonDetails(null);
    setActiveTab(null);
    setTypeData(null);
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch Pokémon details');
      }
      const data = await response.json();
      if (requestId !== detailsRequestRef.current) {
        return;
      }
      setPokemonDetails(data);
      setActiveTab(data.types[0]?.type.name || null);
      if (data.types[0]?.type.name) {
        fetchTypeData(data.types[0].type.name);
      }
    } catch (err) {
      if (requestId !== detailsRequestRef.current) {
        return;
      }
      setPokemonDetails(null);
      setActiveTab(null);
      setDetailsError(err.message);
    } finally {
      if (requestId === detailsRequestRef.current) {
        setDetailsLoading(false);
      }
    }
  };

  const fetchTypeData = async (typeName) => {
    setTypeLoading(true);
    setTypeData(null);
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/type/${typeName}`);
      if (!response.ok) {
        throw new Error('Failed to fetch type data');
      }
      const data = await response.json();
      setTypeData(data);
    } catch (err) {
      console.error('Error fetching type data:', err);
      setTypeData(null);
    } finally {
      setTypeLoading(false);
    }
  };

  const handlePokemonClick = (poke) => {
    setSelectedPokemon(poke);
    fetchPokemonDetails(poke.url);
  };

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const isSearching = normalizedSearchQuery.length > 0;
  const displayedPokemon = isSearching
    ? allPokemon.filter((poke) => poke.name.toLowerCase().includes(normalizedSearchQuery))
    : pokemon;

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
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
            />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 flex gap-8">
        <div className="flex-1">
          <SearchBar
            searchTerm={searchQuery}
            onSearchChange={setSearchQuery}
            onSearch={() => {}} 
          />

          <PokemonTable
            pokemon={displayedPokemon}
            selectedPokemon={selectedPokemon}
            onSelect={handlePokemonClick}
            loading={loading && !isSearching}
            error={error}
          />

          {/* Pagination */}
          {!isSearching && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}

          {isSearching && (
            <div className="bg-gray-50 px-6 py-4 flex items-center justify-between gap-4 mt-4 rounded-2xl">
              <div className="text-sm text-gray-600">
                {searchLoading
                  ? 'Loading searchable Pokémon list...'
                  : `Found ${displayedPokemon.length} Pokémon matching "${searchQuery.trim()}".`}
              </div>
              <button
                onClick={() => setSearchQuery('')}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-white hover:border-gray-400 transition-all duration-200"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* Right Column - Details */}
        <div className="w-96">
          <PokemonDetails
            selectedPokemon={selectedPokemon}
            pokemonDetails={pokemonDetails}
            typeData={typeData}
            typeLoading={typeLoading}
            activeTab={activeTab}
            onTabChange={(typeName) => {
              setActiveTab(typeName);
              fetchTypeData(typeName);
            }}
            loading={detailsLoading}
            error={detailsError}
          />
        </div>
      </div>
    </div>
  );
}
