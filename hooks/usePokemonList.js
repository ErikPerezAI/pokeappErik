import { useEffect } from "react";
import { useApiRequest } from "./useApiRequest";
import { fetchPokemonList } from "../services/pokemonService";

export function usePokemonList(limit = 20) {
  const { data, loading, error, execute } = useApiRequest();

  useEffect(() => {
    execute(() => fetchPokemonList(limit));
  }, [execute, limit]);

  return {
    pokemons: data?.results ?? [],
    loading,
    error: error ? "No se pudieron cargar los pokemons." : null,
  };
}
