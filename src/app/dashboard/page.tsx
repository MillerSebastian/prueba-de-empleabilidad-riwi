'use client';

import { useEffect, useMemo, useState } from 'react';
import { Character } from '@/types/characters.types';
import { Card } from '../components/Card';
import { DataCard } from '../components/dataCard';
import { Filters } from '../components/filters';
import { getCharacters } from '@/services/api';

// Removed unused interface


export default function DashboardPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [filteredCharacters, setFilteredCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);


  interface Stats {
    total: number;
    alive: number;
    dead: number;
    unknown: number;
  }

  const [stats, setStats] = useState<Stats>({
    total: 0,
    alive: 0,
    dead: 0,
    unknown: 0,
  });

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    try {
      setLoading(true);
      const data = await getCharacters();

      setCharacters(data);
      setFilteredCharacters(data);
      calculateStats(data);
    } catch (err: any) {
      setError(err.message || 'Error inesperado');
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (list: Character[]) => {
    const alive = list.filter(c => c.status === 'Alive').length;
    const dead = list.filter(c => c.status === 'Dead').length;
    const unknown = list.filter(c => c.status === 'unknown').length;

    setStats({
      total: list.length,
      alive,
      dead,
      unknown,
    });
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

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="spinner-border text-primary"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger m-4">
        <strong>Error:</strong> {error}
      </div>
    );
  }

  return (
    <div className="container-fluid p-4">
      <h1 className="mb-4 text-2xl font-bold justify-center text-center">Dashboard de Personajes</h1>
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
      <div className="flex flex-wrap gap-4 justify-center">
        {filteredCharacters.map(character => (
          <Card
            key={character.id}
            title={character.name}
            imageUrl={character.image}
            status={character.status}
            species={character.species}
          />
        ))}
      </div>
      {filteredCharacters.length === 0 && (
        <div className="alert alert-info mt-4">
          No se encontraron resultados.
        </div>
      )}
    </div>
  );
}
