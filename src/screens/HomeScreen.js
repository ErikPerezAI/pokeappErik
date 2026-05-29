import { useEffect, useState } from "react";

import {
  View,
  Text,
  FlatList,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import PokemonListItem from "../components/PokemonListItem";
import PokemonCard from "../components/PokemonCard";

import {
  getPokemons,
  getPokemonByName,
} from "../services/pokemonApi";

import styles from "../styles/homeStyles";

export default function HomeScreen({ navigation }) {
  const [pokemons, setPokemons] = useState([]);
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    loadPokemons();
  }, []);

  const loadPokemons = async () => {
    const data = await getPokemons();

    setPokemons(data);
  };

  const handleSelectPokemon = async (name) => {
    const data = await getPokemonByName(name);

    setPokemon(data);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.arriba}>
        <Text>Lista de pokemons</Text>

        <FlatList
          data={pokemons}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => (
            <PokemonListItem
              pokemon={item}
              onPress={() =>
                handleSelectPokemon(item.name)
              }
            />
          )}
        />
      </View>

      <View style={styles.abajo}>
        <Text>Detalles del pokemon</Text>

        {pokemon ? (
          <PokemonCard
            pokemon={pokemon}
            onPress={() =>
              navigation.navigate("Detalles", {
                pokemon,
              })
            }
          />
        ) : (
          <Text>
            Selecciona un pokemon
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}