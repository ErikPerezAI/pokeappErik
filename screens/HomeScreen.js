import { ActivityIndicator, Text, View } from "react-native";
import { globalStyles } from "../styles";
import PokemonList from "../components/PokemonList";
import PokemonSummary from "../components/PokemonSummary";

export default function HomeScreen({
  pokemons,
  loading,
  error,
  selectedPokemon,
  onSelectPokemon,
  navigation,
}) {
  return (
    <View style={globalStyles.container}>
      <View style={globalStyles.listSection}>
        <Text style={globalStyles.sectionTitle}>Lista de pokemons</Text>

        {loading ? (
          <ActivityIndicator size="large" color="#3a86ff" />
        ) : error ? (
          <Text style={globalStyles.errorText}>{error}</Text>
        ) : (
          <PokemonList pokemons={pokemons} onSelectPokemon={onSelectPokemon} />
        )}
      </View>

      <View style={globalStyles.detailsSection}>
        <Text style={globalStyles.sectionTitle}>Detalles del pokemon</Text>

        {selectedPokemon ? (
          <PokemonSummary
            pokemon={selectedPokemon}
            onPress={() => navigation.navigate("Detalles", { pokemon: selectedPokemon })}
          />
        ) : (
          <Text style={globalStyles.emptyText}>Selecciona un pokemon para ver sus detalles</Text>
        )}
      </View>
    </View>
  );
}
