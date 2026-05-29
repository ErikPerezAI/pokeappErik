import { useCallback } from "react";
import { useApiRequest } from "./useApiRequest";
import { fetchPokemonDetails } from "../services/pokemonService";

export function usePokemonDetails() {
  const { data, loading, error, execute } = useApiRequest();

  const loadPokemon = useCallback(
    async (name) => {
      return execute(() => fetchPokemonDetails(name));
    },
    [execute]
  );

  return {
    pokemon: data,
    loading,
    error: error ? "No se pudieron cargar los detalles del pokemon." : null,
    loadPokemon,
  };
}
