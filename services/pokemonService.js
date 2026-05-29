const API_BASE = "https://pokeapi.co/api/v2/pokemon";

const fetchJson = async (url) => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
};

export const fetchPokemonList = async (limit = 20) => {
  return fetchJson(`${API_BASE}?limit=${limit}`);
};

export const fetchPokemonDetails = async (name) => {
  return fetchJson(`${API_BASE}/${name}`);
};
