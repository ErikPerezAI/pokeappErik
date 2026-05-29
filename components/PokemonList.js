import { useCallback } from "react";
import { FlatList, Pressable, Text, View } from "react-native";
import { globalStyles } from "../styles";

export default function PokemonList({ pokemons, onSelectPokemon }) {
  const renderPokemonItem = useCallback(
    ({ item }) => (
      <Pressable style={globalStyles.pokemonButton} onPress={() => onSelectPokemon(item.name)}>
        <Text style={globalStyles.pokemonText}>{item.name}</Text>
      </Pressable>
    ),
    [onSelectPokemon]
  );

  return (
    <FlatList
      data={pokemons}
      keyExtractor={(item) => item.name}
      renderItem={renderPokemonItem}
      ItemSeparatorComponent={() => <View style={globalStyles.separator} />}
      contentContainerStyle={globalStyles.listContainer}
    />
  );
}
