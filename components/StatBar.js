import { Text, View } from "react-native";
import { detailStyles } from "../styles";

export default function StatBar({ label, value }) {
  const width = `${Math.min((value / 300) * 100, 100)}%`;

  return (
    <View style={detailStyles.statRow}>
      <Text style={detailStyles.statName}>{label}</Text>
      <View style={detailStyles.barBackground}>
        <View style={[detailStyles.barFill, { width }]} />
      </View>
    </View>
  );
}
