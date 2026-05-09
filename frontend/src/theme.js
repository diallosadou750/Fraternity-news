/**
 * Palettes de couleurs pour Fraternité Médias
 * Chaque palette définit l'accent primaire utilisé dans l'UI.
 *
 * Pour activer une palette, changez la valeur de ACTIVE_THEME dans theme.js
 */

export const THEMES = {
  // 🟠 Palette actuelle — énergique panafricaine (or / orange)
  amber: {
    name: "Amber / Orange (actuel)",
    from: "from-emerald-600",
    via: "via-emerald-500",
    to: "to-amber-500",
    accent: "emerald-500",
    accentHex: "#10b981",
    gradient: "from-emerald-500 to-amber-600",
  },

  // 🔴 Palette news classique — BBC / Le Monde
  red: {
    name: "Rouge Info (classique presse)",
    from: "from-red-700",
    via: "via-red-600",
    to: "to-red-500",
    accent: "red-500",
    accentHex: "#ef4444",
    gradient: "from-red-500 to-rose-600",
  },

  // 🇬🇳 Palette Guinée — rouge / jaune / vert
  guinea: {
    name: "Drapeau Guinée",
    from: "from-red-600",
    via: "via-yellow-500",
    to: "to-green-600",
    accent: "yellow-400",
    accentHex: "#FCD116",
    gradient: "from-yellow-400 to-green-600",
  },

  // 🌿 Palette émeraude — moderne africaine (vert forêt + doré)
  emerald: {
    name: "Émeraude / Or",
    from: "from-emerald-700",
    via: "via-emerald-600",
    to: "to-emerald-500",
    accent: "emerald-400",
    accentHex: "#10b981",
    gradient: "from-emerald-500 to-emerald-500",
  },

  // 🌊 Palette cyan-purple — moderne tech-media
  ocean: {
    name: "Océan / Indigo",
    from: "from-cyan-600",
    via: "via-blue-600",
    to: "to-indigo-600",
    accent: "cyan-400",
    accentHex: "#06b6d4",
    gradient: "from-cyan-500 to-indigo-600",
  },
};

// Changez cette ligne pour tester une palette : "amber" | "red" | "guinea" | "emerald" | "ocean"
export const ACTIVE_THEME = "amber";

export const theme = THEMES[ACTIVE_THEME];
