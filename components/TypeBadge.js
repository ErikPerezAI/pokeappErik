import { Text, View } from "react-native";
import { detailStyles, getTypeColor } from "../styles";

export default function TypeBadge({ type }) {
  return (
    <View style={[detailStyles.typeBadge, { backgroundColor: getTypeColor(type) }]}> 
      <Text style={detailStyles.typeText}>{type}</Text>
    </View>
  );
}
