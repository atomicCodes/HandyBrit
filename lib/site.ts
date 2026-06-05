export const OWNER_EMAIL =
  process.env.OWNER_EMAIL ?? "hello@handybrit.co.uk";

export const OWNER_PHONE = "07000 000 000";
export const OWNER_PHONE_HREF = "tel:+447000000000";

export const SERVICES = [
  {
    icon: "🛠",
    title: "General repairs",
    description:
      "Squeaky floors, loose handles, cracked plaster, and those odd jobs you've been putting off.",
  },
  {
    icon: "🚿",
    title: "Plumbing & bathrooms",
    description:
      "Tap replacements, minor leaks, silicone resealing, and fixture installs.",
  },
  {
    icon: "🎨",
    title: "Painting & decorating",
    description:
      "Feature walls, touch-ups, woodwork, and tidy prep for a lasting finish.",
  },
  {
    icon: "📦",
    title: "Assembly & mounting",
    description:
      "Flat-pack furniture, TV brackets, shelves, curtain poles, and more.",
  },
  {
    icon: "🌿",
    title: "Garden & outdoor",
    description:
      "Fence repairs, decking fixes, shed maintenance, and gutter clearing.",
  },
  {
    icon: "⚡",
    title: "Electrical basics",
    description:
      "Light fittings, switches, and smoke alarms — always to safe standards.",
  },
] as const;

export const SERVICE_OPTIONS = [
  "General repairs",
  "Plumbing & bathrooms",
  "Painting & decorating",
  "Assembly & mounting",
  "Garden & outdoor",
  "Electrical basics",
  "Other / not sure",
] as const;
