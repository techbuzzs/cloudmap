export const themes = {
  "paper-light": "Paper Light",
  "terminal-dark": "Terminal Dark",
  "tactile-pop": "Tactile Pop",
  "editorial-warm": "Editorial Warm",
  "midnight-indigo": "Midnight Indigo",
} as const;

export type Theme = keyof typeof themes;

export const APP_CONFIG = {
  APP_ID: "62",
  APP_SLUG: "cloudmap",
  APP_NAME: "GCP ↔ AWS ↔ Azure Cloud Map",
  APP_SHORT_NAME: "CloudMap",
  APP_TAGLINE: "Instant searchable service mapping, architectural nuances, and migration notes across Google Cloud, AWS, and Azure.",
  CATEGORY: "study",
  DEFAULT_THEME: "paper-light" as Theme,
};
