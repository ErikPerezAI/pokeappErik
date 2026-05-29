import {
  Pressable,
  Text,
} from "react-native";

export default function PokemonListItem({
  pokemon,
  onPress,
}) {
  return (
    <Pressable onPress={onPress}>
      <Text>{pokemon.name}</Text>
    </Pressable>
  );
}