import { Image, Pressable, Text, View } from "react-native";
import { globalStyles } from "../styles";

export default function PokemonSummary({ pokemon, onPress }) {
  return (
    <View style={globalStyles.summaryCard}>
      <Image style={globalStyles.thumbnail} source={{ uri: pokemon.sprites?.front_default }} />
      <Text style={globalStyles.selectedName}>{pokemon.name}</Text>
      <Pressable style={globalStyles.detailButton} onPress={onPress}>
        <Text style={globalStyles.detailButtonText}>Ver detalles</Text>
      </Pressable>
    </View>
  );
}
