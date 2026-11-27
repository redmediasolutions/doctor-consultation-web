/** Same lists and timings as the Flutter kiosk (lib/core/constants/app_constants.dart). */
export const COMMON_SYMPTOMS = [
  "Acne / pimples",
  "Skin rash",
  "Itching",
  "Fungal infection",
  "Dark spots / pigmentation",
  "Dry or flaky skin",
  "Eczema",
  "Psoriasis",
  "Hives / skin allergy",
  "Warts / skin growth",
  "Boils / skin infection",
  "Nail problem",
  "Hair fall",
  "Thinning / bald patches",
  "Dandruff",
  "Itchy scalp",
] as const;

export const DURATIONS = ["Few days", "1–2 weeks", "About a month", "1–6 months", "More than 6 months"] as const;

/** Kiosk returns to the welcome screen this long after a consultation ends. */
export const KIOSK_RESET_SECONDS = 90;

/** An abandoned form resets after this much inactivity. */
export const KIOSK_IDLE_MS = 3 * 60 * 1000;

/** How often the kiosk checks its consultation (also tells the server the kiosk is still there). */
export const KIOSK_POLL_MS = 2500;

/** Doctors list refresh on the welcome / form screens. */
export const DOCTORS_POLL_MS = 10_000;
