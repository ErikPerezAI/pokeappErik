import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import HomeScreen from "./screens/HomeScreen";
import DetailsScreen from "./screens/DetailsScreen";
import { usePokemonList } from "./hooks/usePokemonList";
import { usePokemonDetails } from "./hooks/usePokemonDetails";

const Stack = createNativeStackNavigator();

export default function App() {
  const { pokemons, loading, error } = usePokemonList();
  const { pokemon, loadPokemon } = usePokemonDetails();

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" options={{ title: "Pokemons" }}>
            {(props) => (
              <HomeScreen
                {...props}
                pokemons={pokemons}
                loading={loading}
                error={error}
                selectedPokemon={pokemon}
                onSelectPokemon={loadPokemon}
              />
            )}
          </Stack.Screen>
          <Stack.Screen
            name="Detalles"
            component={DetailsScreen}
            options={{ title: "Detalle del Pokemon" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}