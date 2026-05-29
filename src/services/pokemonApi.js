const API_URL = "https://pokeapi.co/api/v2/pokemon";

export const getPokemons = async () => {
  try {
    const res = await fetch(`${API_URL}?limit=20`);

    const data = await res.json();

    return data.results;
  } catch (error) {
    console.error("error getPokemons", error);
  }
};

export const getPokemonByName = async (name) => {
  try {
    const res = await fetch(`${API_URL}/${name}`);

    const data = await res.json();

    return data;
  } catch (error) {
    console.error("error getPokemonByName", error);
  }
};