/**
 * Gallery — one entry per project: photo + customer quote together.
 *
 * Add images to public/gallery/ then set src to "/gallery/your-file.jpg"
 */

export type GalleryEntry = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  quote: string;
  author: string;
  detail?: string;
};

export const GALLERY_ENTRIES: GalleryEntry[] = [
  {
    id: "gallery-wall",
    src: "/gallery/living-room.jpg",
    alt: "Living room with wall decor and mounted items",
    caption: "Shelving & mounting",
    quote:
      "Brilliant work hanging our gallery wall and fixing a sticking door. Arrived on time, left everything spotless.",
    author: "Sarah M.",
    detail: "Homeowner",
  },
  {
    id: "mounting",
    src: "/gallery/mounting.jpg",
    alt: "Person installing equipment in a home",
    caption: "Assembly & mounting",
    quote:
      "Rich mounted our TV and built custom shelving in an afternoon. Straight, level, and no mess left behind.",
    author: "James T.",
    detail: "Living room refresh",
  },
  {
    id: "plumbing",
    src: "/gallery/plumbing.jpg",
    alt: "Plumber working on bathroom fixtures",
    caption: "Plumbing & bathrooms",
    quote:
      "Replaced our kitchen tap and resealed the shower — no more drips. Clear price before he started.",
    author: "Maria L.",
    detail: "Bathroom update",
  },
  {
    id: "electrical",
    src: "/gallery/electrical.jpg",
    alt: "Handyman fitting a light fixture and switch plate",
    caption: "Electrical basics",
    quote:
      "New ceiling lights, dimmer switches, and a smoke alarm fitted — neat wiring and everything tested before he left.",
    author: "David K.",
    detail: "Lighting & switches",
  },
  {
    id: "repairs",
    src: "/gallery/repairs.jpg",
    alt: "Handyman working on a home repair project",
    caption: "General repairs",
    quote:
      "From squeaky floors to a loose banister — Handy Brit knocked out our whole list in one afternoon.",
    author: "Chris P.",
    detail: "Honey-do list",
  },
  {
    id: "exterior",
    src: "/gallery/exterior.jpg",
    alt: "Well-maintained home exterior",
    caption: "Home maintenance",
    quote:
      "Fence boards, gutter clearing, and a sticky gate — all done in one visit. Reliable and easy to book.",
    author: "Helen R.",
    detail: "Exterior upkeep",
  },
  {
    id: "computer-help",
    src: "/gallery/computer-help.jpg",
    alt: "Laptop computer setup on a desk",
    caption: "Computer help",
    quote:
      "Fixed a painfully slow laptop, moved our files to the new PC, and set up email on my phone. Clear explanations, no jargon.",
    author: "Tom W.",
    detail: "Home office setup",
  },
  {
    id: "smart-home",
    src: "/gallery/smart-home.jpg",
    alt: "Smart home devices and connected technology",
    caption: "Smart home",
    quote:
      "Installed our video doorbell, thermostat, and smart locks — everything works together and Rich showed us the apps.",
    author: "Priya N.",
    detail: "Smart home setup",
  },
];
