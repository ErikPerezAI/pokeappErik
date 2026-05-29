import { StyleSheet } from "react-native";

export const COLORS = {
  background: "#ffffff",
  surface: "#f0f0f0",
  primary: "#3a86ff",
  danger: "#d62828",
  text: "#212121",
  textSecondary: "#646464",
  detailBackground: "#f4a261",
  detailSurface: "#2b2d42",
  white: "#ffffff",
};

const TYPE_COLORS = {
  fire: "#d62828",
  water: "#3a86ff",
  grass: "#2a9d8f",
  electric: "#ffbe0b",
  poison: "#9d4edd",
  flying: "#8ecae6",
  bug: "#70e000",
  normal: "#adb5bd",
};

export const getTypeColor = (type) => TYPE_COLORS[type] ?? COLORS.textSecondary;
export const formatWeight = (weight) => `${weight / 10} kg`;
export const formatHeight = (height) => `${height / 10} m`;

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listSection: {
    flex: 0.6,
    padding: 16,
  },
  detailsSection: {
    flex: 0.4,
    padding: 16,
    borderTopWidth: 1,
    borderColor: "#e0e0e0",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: COLORS.text,
  },
  pokemonButton: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: COLORS.surface,
  },
  pokemonText: {
    fontSize: 16,
    textTransform: "capitalize",
    color: COLORS.text,
  },
  separator: {
    height: 10,
  },
  listContainer: {
    paddingBottom: 16,
  },
  summaryCard: {
    alignItems: "center",
  },
  thumbnail: {
    width: 100,
    height: 100,
  },
  selectedName: {
    fontSize: 20,
    fontWeight: "bold",
    textTransform: "capitalize",
    color: COLORS.text,
    marginTop: 12,
  },
  detailButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    marginTop: 12,
  },
  detailButtonText: {
    color: COLORS.white,
    fontWeight: "bold",
  },
  emptyText: {
    color: COLORS.textSecondary,
  },
  errorText: {
    color: COLORS.danger,
  },
});

export const detailStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.detailBackground,
  },
  topContainer: {
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerText: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: "bold",
  },
  number: {
    color: COLORS.white,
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
    flex: 1,
    backgroundColor: COLORS.detailSurface,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 24,
    paddingTop: 36,
  },
  name: {
    textAlign: "center",
    color: COLORS.white,
    fontSize: 34,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  typesContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 15,
  },
  typeBadge: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
  },
  typeText: {
    color: COLORS.white,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 30,
  },
  infoBlock: {
    alignItems: "center",
  },
  infoValue: {
    color: COLORS.white,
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
    color: COLORS.white,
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
    color: COLORS.white,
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
  placeholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: COLORS.white,
    fontSize: 16,
  },
});
