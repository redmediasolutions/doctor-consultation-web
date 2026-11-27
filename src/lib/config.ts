/**
 * Public settings (safe in the browser). Server secrets live in src/lib/server/env.ts.
 */
export const BRAND = {
  name: process.env.NEXT_PUBLIC_BRAND_NAME || "MedConnect",
  chain: process.env.NEXT_PUBLIC_CHAIN_NAME || "MedConnect Pharmacy",
  tagline: "Skin & hair specialist consultations at your neighbourhood pharmacy",
};

/** Agora App ID is not a secret (the certificate is). Same value as in the Flutter app. */
export const AGORA_APP_ID = process.env.NEXT_PUBLIC_AGORA_APP_ID || "91a5d012fb4b490b94732cf3b1371a95";

/** Fixed Agora uids inside a consultation channel — must match the Flutter app. */
export const RTC_UID = { patient: 1001, doctor: 2001 } as const;

/**
 * MedConnect is for skin & hair care only. These are the only specialties doctors can have
 * and patients can pick — must match SPECIALTIES in the Node backend (Modules/tele.js) and the Flutter app.
 */
export const SPECIALTIES = ["Dermatology", "Trichology"] as const;

/** What each specialty covers, in patient-friendly words. */
export const SPECIALTY_INFO: Record<(typeof SPECIALTIES)[number], { label: string; covers: string }> = {
  Dermatology: { label: "Skin specialist", covers: "Acne, rashes, itching, infections, pigmentation, nails" },
  Trichology: { label: "Hair specialist", covers: "Hair fall, thinning, dandruff, scalp problems" },
};

/** Doctors who haven't pinged for this long show as offline. */
export const DOCTOR_HEARTBEAT_TIMEOUT_MS = 45_000;
