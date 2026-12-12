/** Icônes au trait (24×24, stroke), une entrée = liste de tracés SVG. Utilisées par la section Équipe. */
export const icons = {
  energy: ["M13 2 4 14h7l-1 8 9-12h-7z"],
  automation: [
    "M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1",
    "M15 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM9 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM17 16a2 2 0 1 1 0 4 2 2 0 0 1 0-4z",
  ],
  network: ["M2 9a15 15 0 0 1 20 0", "M5 12.5a10 10 0 0 1 14 0", "M8.5 16a5 5 0 0 1 7 0", "M12 19.5h.01"],
} as const;

export type IconName = keyof typeof icons;
