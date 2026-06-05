export const OWNER_NAME = "Rich Holmes";
export const OWNER_TITLE = "Owner";

export const OWNER_EMAIL =
  process.env.OWNER_EMAIL ?? "info@handybrit.com";

export const OWNER_PHONE = "415 501 0777";
export const OWNER_PHONE_HREF = "tel:+14155010777";

export const TAGLINE = "Handyman services";

export const SERVICES = [
  {
    title: "General repairs",
    description:
      "Squeaky floors, loose handles, cracked plaster, and those odd jobs you've been putting off.",
  },
  {
    title: "Plumbing & bathrooms",
    description:
      "Tap replacements, minor leaks, silicone resealing, and fixture installs.",
  },
  {
    title: "Assembly & mounting",
    description:
      "Flat-pack furniture, TV brackets, shelves, curtain poles, and more.",
  },
  {
    title: "Electrical basics",
    description:
      "Light fittings, switches, and smoke alarms — always to safe standards.",
  },
  {
    title: "Computer & smart home",
    description:
      "PC and Mac setup, Wi‑Fi troubleshooting, smart speakers, doorbells, thermostats, and getting your devices talking to each other.",
  },
] as const;

export const SERVICE_OPTIONS = [
  "General repairs",
  "Plumbing & bathrooms",
  "Assembly & mounting",
  "Electrical basics",
  "Computer & smart home",
  "Other / not sure",
] as const;
