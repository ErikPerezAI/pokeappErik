export const getTypeColor = (type) => {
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

  return colors[type] || "#666";
};