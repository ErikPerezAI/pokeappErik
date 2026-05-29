import {
  View,
  Text,
  Image,
  ScrollView,
} from "react-native";

import styles from "../styles/detailStyles";

import { getTypeColor } from "../utils/pokemonColors";

export default function DetailsScreen({
  route,
}) {

  const { pokemon } = route.params;

  const tipos = pokemon.types.map(
    (t) => t.type.name
  );

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* PARTE SUPERIOR */}
      <View style={styles.topContainer}>

        {/* HEADER */}
        <View style={styles.header}>

          <Text style={styles.headerText}>
            Pokedex
          </Text>

          <Text style={styles.number}>
            #{pokemon.id}
          </Text>

        </View>

        {/* IMAGEN */}
        <Image
          style={styles.pokemonImage}
          source={{
            uri:
              pokemon.sprites.other[
                "official-artwork"
              ].front_default,
          }}
        />
      </View>

      {/* CARD */}
      <View style={styles.bottomContainer}>

        {/* NOMBRE */}
        <Text style={styles.name}>
          {pokemon.name}
        </Text>

        {/* TIPOS */}
        <View style={styles.typesContainer}>

          {tipos.map((type) => (

            <View
              key={type}
              style={[
                styles.typeBadge,
                {
                  backgroundColor:
                    getTypeColor(type),
                },
              ]}
            >

              <Text style={styles.typeText}>
                {type}
              </Text>

            </View>
          ))}
        </View>

        {/* PESO Y ALTURA */}
        <View style={styles.infoRow}>

          <View>
            <Text style={styles.infoValue}>
              {pokemon.weight / 10} KG
            </Text>

            <Text style={styles.infoLabel}>
              Weight
            </Text>
          </View>

          <View>
            <Text style={styles.infoValue}>
              {pokemon.height / 10} M
            </Text>

            <Text style={styles.infoLabel}>
              Height
            </Text>
          </View>

        </View>

        {/* STATS */}
        <Text style={styles.statsTitle}>
          Base Stats
        </Text>

        {pokemon.stats.map((stat) => (

          <View
            key={stat.stat.name}
            style={styles.statRow}
          >

            <Text style={styles.statName}>
              {stat.stat.name.toUpperCase()}
            </Text>

            <View style={styles.barBackground}>

              <View
                style={[
                  styles.barFill,
                  {
                    width: `${
                      (stat.base_stat / 300) *
                      100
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
}