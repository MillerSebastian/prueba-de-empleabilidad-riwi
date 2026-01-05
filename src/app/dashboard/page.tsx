'use client';

import { useEffect, useMemo, useState } from 'react';
import { Character, Info } from '@/types/characters.types';
import { Card } from '../components/Card';
import { DataCard } from '../components/dataCard';
import { Filters } from '../components/filters';
import { CardSkeleton } from '../components/CardSkeleton';
import { Alert } from '../components/Alert';
import { getCharacters } from '@/services/api';
import { calculateStats, Stats } from '@/utils/stats';

export default function DashboardPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [filteredCharacters, setFilteredCharacters] = useState<Character[]>([]);
  const [info, setInfo] = useState<Info | null>(null);
  const [page, setPage] = useState<number>(1);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [stats, setStats] = useState<Stats>({
    total: 0,
    alive: 0,
    dead: 0,
    unknown: 0,
  });

  useEffect(() => {
    fetchCharacters(page);
  }, [page]);

  const fetchCharacters = async (currentPage: number) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getCharacters(currentPage);

      setCharacters(data.results);
      setFilteredCharacters(data.results);
      setInfo(data.info);
      setStats(calculateStats(data.results));
    } catch (err: any) {
      setError(err.message || 'Error inesperado al cargar personajes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let temp = [...characters];

    if (search) {
      temp = temp.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      temp = temp.filter(c => c.status === statusFilter);
    }

    setFilteredCharacters(temp);
  }, [search, statusFilter, characters]);

  const totalCharacters = useMemo(() => {
    return filteredCharacters.length;
  }, [filteredCharacters]);

  const handlePrev = () => {
    if (info?.prev) setPage(p => p - 1);
  };

  const handleNext = () => {
    if (info?.next) setPage(p => p + 1);
  };

  if (error) {
    return (
      <div className="container mx-auto p-4 max-w-7xl">
        <Alert message={error} type="error" />
        <button
          onClick={() => fetchCharacters(page)}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      <h1 className="mb-8 text-3xl font-bold text-center text-gray-800">Dashboard de Personajes</h1>

      {/* DataCard */}
      <DataCard stats={stats} />

      {/* Filtros */}
      <Filters
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        totalCharacters={totalCharacters}
      />

      {/* Lista */}
      <div className="flex flex-wrap gap-6 justify-center">
        {loading ? (
          Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)
        ) : (
          filteredCharacters.map(character => (
            <Card
              key={character.id}
              title={character.name}
              imageUrl={character.image}
              status={character.status}
              species={character.species}
            />
          ))
        )}
      </div>

      {!loading && filteredCharacters.length === 0 && (
        <div className="mt-8 max-w-md mx-auto">
          <Alert message="No se encontraron resultados con los filtros actuales." type="info" />
        </div>
      )}

      {/* Pagination */}
      {!loading && filteredCharacters.length > 0 && (
        <div className="flex justify-center items-center gap-4 mt-12 mb-8">
          <button
            onClick={handlePrev}
            disabled={!info?.prev}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${!info?.prev
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
          >
            Anterior
          </button>

          <span className="text-gray-600 font-medium">
            Página {page} {info?.pages ? `de ${info.pages}` : ''}
          </span>

          <button
            onClick={handleNext}
            disabled={!info?.next}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${!info?.next
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
