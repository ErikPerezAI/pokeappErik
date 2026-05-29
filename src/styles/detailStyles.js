import { StyleSheet } from "react-native";

export default StyleSheet.create({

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