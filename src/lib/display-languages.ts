/** Display-only language catalogue for the navbar dropdown. English is current; others coming soon. */
export const DISPLAY_LANGUAGES = [
  { code: "en", label: "English", native: "English", current: true },
  // India
  { code: "hi", label: "Hindi", native: "हिन्दी", current: false },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ", current: false },
  { code: "ml", label: "Malayalam", native: "മലയാളം", current: false },
  { code: "ta", label: "Tamil", native: "தமிழ்", current: false },
  { code: "te", label: "Telugu", native: "తెలుగు", current: false },
  // Global
  { code: "es", label: "Spanish", native: "Español", current: false },
  { code: "de", label: "German", native: "Deutsch", current: false },
  { code: "fr", label: "French", native: "Français", current: false },
  { code: "pt", label: "Portuguese", native: "Português", current: false },
  { code: "ar", label: "Arabic", native: "العربية", current: false },
] as const;
