import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
} from "react-native";

import {
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  NavigationContainer,
  useNavigation,
} from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();

export default function App() {
  const [pokemons, setPokemons] = useState([]);
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    const getPokemons = async () => {
      try {
        const res = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=20"
        );

        const data = await res.json();

        setPokemons(data.results);
      } catch (error) {
        console.error("error en funcion getPokemons", error);
      }
    };

    getPokemons();
  }, []);

  const getPokemon = async (nombre) => {
    try {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nombre}`
      );

      const data = await res.json();

      setPokemon(data);
    } catch (error) {
      console.error("error en funcion getPokemon", error);
    }
  };

  const Home = () => {
    const navigation = useNavigation();

    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.arriba}>
          <Text>Lista de pokemons</Text>

          <FlatList
            data={pokemons}
            keyExtractor={(item) => item.name}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => {
                  getPokemon(item.name);
                }}
              >
                <Text>{item.name}</Text>
              </Pressable>
            )}
          />
        </View>

        <View style={styles.abajo}>
          <Text>Detalles del pokemon</Text>

          {pokemon ? (
            <View>
              <Image
                style={{ width: 100, height: 100 }}
                source={{
                  uri: pokemon?.sprites?.front_default,
                }}
              />

              <Text>{pokemon.name}</Text>

              <Pressable
                onPress={() => {
                  navigation.navigate("Detalles", {
                    pokemon: pokemon,
                  });
                }}
              >
                <Text>Ver detalles</Text>
              </Pressable>
            </View>
          ) : (
            <Text>
              Selecciona un pokemon para ver sus detalles
            </Text>
          )}
        </View>
      </SafeAreaView>
    );
  };

const Detalles = ({ route }) => {

  // route.params trae los datos enviados desde navigation.navigate()
  // acá obtenemos el pokemon seleccionado
  const { pokemon } = route.params;


  // pokemon.types es un array
  // usamos map para guardar solo los nombres de los tipos
  // ejemplo: ["fire", "flying"]
  const tipos = pokemon.types.map((t) => t.type.name);



  // función para devolver colores según el tipo del pokemon
  const getTypeColor = (type) => {

    // objeto con colores
    const colors = {
      fire: "#d62828",
      water: "#3a86ff",
      grass: "#2a9d8f",
      electric: "#ffbe0b",
      poison: "#9d4edd",
      flying: "#8ecae6",
      bug: "#70e000",
      normal: "#adb5bd",
    };

    // si existe el color lo devuelve
    // sino devuelve gris
    return colors[type] || "#666";
  };



  // lo que retorna la pantalla
  return (

    // SafeAreaView evita que se meta debajo de la barra del celular
    <ScrollView style={detailStyles.container} showsVerticalScrollIndicator={false}>


      {/* ========================= */}
      {/* PARTE NARANJA SUPERIOR */}
      {/* ========================= */}

      <View style={detailStyles.topContainer}>


        {/* HEADER */}
        <View style={detailStyles.header}>


          {/* titulo */}
          <Text style={detailStyles.headerText}>
            Pokedex
          </Text>


          {/* numero del pokemon */}
          <Text style={detailStyles.number}>
            #{pokemon.id}
          </Text>

        </View>



        {/* IMAGEN DEL POKEMON */}
        <Image

          // estilos de la imagen
          style={detailStyles.pokemonImage}

          // imagen oficial del pokemon
          source={{
            uri:
              pokemon.sprites.other["official-artwork"]
                .front_default,
          }}
        />
      </View>




      {/* ========================= */}
      {/* CARD OSCURA */}
      {/* ========================= */}

      <View style={detailStyles.bottomContainer}>


        {/* NOMBRE DEL POKEMON */}
        <Text style={detailStyles.name}>
          {pokemon.name}
        </Text>





        {/* ========================= */}
        {/* TIPOS */}
        {/* ========================= */}

        <View style={detailStyles.typesContainer}>


          {/* recorremos todos los tipos */}
          {tipos.map((type) => (


            <View
              key={type}

              // usamos array de estilos
              // uno fijo y otro dinámico
              style={[
                detailStyles.typeBadge,

                // color dinámico
                {
                  backgroundColor:
                    getTypeColor(type),
                },
              ]}
            >

              {/* nombre del tipo */}
              <Text style={detailStyles.typeText}>
                {type}
              </Text>

            </View>
          ))}
        </View>







        {/* ========================= */}
        {/* PESO Y ALTURA */}
        {/* ========================= */}

        <View style={detailStyles.infoRow}>


          {/* PESO */}
          <View>

            {/* pokemon.weight viene multiplicado x10 */}
            <Text style={detailStyles.infoValue}>
              {pokemon.weight / 10} KG
            </Text>

            <Text style={detailStyles.infoLabel}>
              Weight
            </Text>

          </View>




          {/* ALTURA */}
          <View>

            {/* pokemon.height viene multiplicado x10 */}
            <Text style={detailStyles.infoValue}>
              {pokemon.height / 10} M
            </Text>

            <Text style={detailStyles.infoLabel}>
              Height
            </Text>

          </View>

        </View>








        {/* ========================= */}
        {/* STATS */}
        {/* ========================= */}

        <Text style={detailStyles.statsTitle}>
          Base Stats
        </Text>





        {/* recorremos las estadísticas */}
        {pokemon.stats.map((stat) => (

          <View
            key={stat.stat.name}
            style={detailStyles.statRow}
          >


            {/* nombre de la estadística */}
            <Text style={detailStyles.statName}>
              {stat.stat.name.toUpperCase()}
            </Text>





            {/* barra blanca */}
            <View style={detailStyles.barBackground}>


              {/* barra roja */}
              <View
                style={[
                  detailStyles.barFill,

                  // ancho dinámico
                  // mientras más stat tenga
                  // más larga la barra
                  {
                    width: `${
                      (stat.base_stat / 300) * 100
                    }%`,
                  },
                ]}
              />
            </View>

          </View>
        ))}
      </View>
    </ScrollView>
  );
};

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Home"
            component={Home}
          />

          <Stack.Screen
            name="Detalles"
            component={Detalles}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  arriba: {
    flex: 0.7,
    backgroundColor: "red",
  },

  abajo: {
    flex: 0.3,
    backgroundColor: "blue",
  },
});



// ACA ABAJO VA detailStyles
const detailStyles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f4a261",
  },

  topContainer: {
    flex: 0.4,
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  headerText: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
  },

  number: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  pokemonImage: {
    width: 220,
    height: 220,
    alignSelf: "center",
    marginTop: 20,
  },

  bottomContainer: {
    flex: 0.6,
    backgroundColor: "#2b2d42",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 70,
  },

  name: {
    textAlign: "center",
    color: "white",
    fontSize: 34,
    fontWeight: "bold",
    textTransform: "capitalize",
  },

  typesContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginTop: 15,
  },

  typeBadge: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
  },

  typeText: {
    color: "white",
    fontWeight: "bold",
    textTransform: "capitalize",
  },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 30,
  },

  infoValue: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },

  infoLabel: {
    color: "#ccc",
    textAlign: "center",
    marginTop: 5,
  },

  statsTitle: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 30,
    marginBottom: 20,
  },

  statRow: {
    marginBottom: 15,
  },

  statName: {
    color: "white",
    marginBottom: 5,
    fontWeight: "bold",
  },

  barBackground: {
    width: "100%",
    height: 12,
    backgroundColor: "#ddd",
    borderRadius: 10,
    overflow: "hidden",
  },

  barFill: {
    height: "100%",
    backgroundColor: "#ff595e",
    borderRadius: 10,
  },
});