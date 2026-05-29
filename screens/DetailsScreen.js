import { Image, ScrollView, Text, View } from "react-native";
import { useMemo } from "react";
import { detailStyles, formatHeight, formatWeight } from "../styles";
import StatBar from "../components/StatBar";
import TypeBadge from "../components/TypeBadge";

export default function DetailsScreen({ route }) {
  const pokemon = route.params?.pokemon;

  const types = useMemo(
    () => pokemon?.types?.map((item) => item.type.name) ?? [],
    [pokemon]
  );

  if (!pokemon) {
    return (
      <View style={detailStyles.placeholder}>
        <Text style={detailStyles.placeholderText}>Pokemon no disponible</Text>
      </View>
    );
  }

  return (
    <ScrollView style={detailStyles.container} showsVerticalScrollIndicator={false}>
      <View style={detailStyles.topContainer}>
        <View style={detailStyles.header}>
          <Text style={detailStyles.headerText}>Pokedex</Text>
          <Text style={detailStyles.number}>#{pokemon.id}</Text>
        </View>

        <Image
          style={detailStyles.pokemonImage}
          source={{ uri: pokemon.sprites?.other?.["official-artwork"]?.front_default }}
        />
      </View>

      <View style={detailStyles.bottomContainer}>
        <Text style={detailStyles.name}>{pokemon.name}</Text>

        <View style={detailStyles.typesContainer}>
          {types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </View>

        <View style={detailStyles.infoRow}>
          <View style={detailStyles.infoBlock}>
            <Text style={detailStyles.infoValue}>{formatWeight(pokemon.weight)}</Text>
            <Text style={detailStyles.infoLabel}>Weight</Text>
          </View>
          <View style={detailStyles.infoBlock}>
            <Text style={detailStyles.infoValue}>{formatHeight(pokemon.height)}</Text>
            <Text style={detailStyles.infoLabel}>Height</Text>
          </View>
        </View>

        <Text style={detailStyles.statsTitle}>Base Stats</Text>
        {pokemon.stats?.map((stat) => (
          <StatBar key={stat.stat.name} label={stat.stat.name.toUpperCase()} value={stat.base_stat} />
        ))}
      </View>
    </ScrollView>
  );
}
