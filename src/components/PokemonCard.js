import {
  View,
  Text,
  Image,
  Pressable,
} from "react-native";

export default function PokemonCard({
  pokemon,
  onPress,
}) {
  return (
    <View>
      <Image
        style={{
          width: 100,
          height: 100,
        }}
        source={{
          uri:
            pokemon?.sprites?.front_default,
        }}
      />

      <Text>{pokemon.name}</Text>

      <Pressable onPress={onPress}>
        <Text>Ver detalles</Text>
      </Pressable>
    </View>
  );
}