/** Mineral Precision reminder: structured product information is concise, tactile, and engineering-led. */

export type Product = {
  slug: string;
  name: string;
  category: "Personal" | "Studio" | "Home";
  line: string;
  price: number;
  image: string;
  imageAlt: string;
  color: string;
  finish: string[];
  storage: string[];
  eyebrow: string;
  description: string;
  highlights: string[];
  highlightNotes: string[];
  specs: { label: string; value: string }[];
};

export const productImages = {
  orbit: "/manus-storage/lumen-hero-orbit_585e6d7f.jpg",
  laptop: "/manus-storage/lumen-device-laptop_33980f1e.jpg",
  phone: "/manus-storage/lumen-device-phone_f16b1438.jpg",
  speaker: "/manus-storage/lumen-device-speaker_9390d91e.jpg",
  mark: "/manus-storage/lumen-aperture-mark_f1ec17b8.png",
};

export const products: Product[] = [
  {
    slug: "arc-one",
    name: "Arc One",
    category: "Personal",
    line: "A clearer way to carry the day.",
    price: 899,
    image: productImages.phone,
    imageAlt: "A fictional graphite personal device against a blue halo",
    color: "Graphite",
    finish: ["Graphite", "Chalk", "Cobalt"],
    storage: ["256 GB", "512 GB", "1 TB"],
    eyebrow: "Personal technology",
    description:
      "An intensely capable personal device, pared back to the decisions that matter. Fast, private, and easy to live with.",
    highlights: ["Edge-to-edge Lumina display", "Private on-device intelligence", "All-day quiet power"],
    highlightNotes: ["Micro-etched glass cuts glare without flattening colour outdoors.", "Routine requests are processed locally before anything leaves the device.", "A full charge is tuned to cover a long day and the first hours of tomorrow."],
    specs: [
      { label: "Display", value: "6.3 in. Lumina OLED" },
      { label: "Frame", value: "Recycled titanium" },
      { label: "Power", value: "Up to 29 hours" },
      { label: "Connectivity", value: "5G / Wi‑Fi 7" },
    ],
  },
  {
    slug: "fieldbook-pro",
    name: "Fieldbook Pro",
    category: "Studio",
    line: "Your work, in a clearer field.",
    price: 1649,
    image: productImages.laptop,
    imageAlt: "A fictional graphite notebook on warm stone",
    color: "Stone graphite",
    finish: ["Stone Graphite", "Mist", "Cobalt"],
    storage: ["512 GB", "1 TB", "2 TB"],
    eyebrow: "Studio technology",
    description:
      "A focused studio machine with deep reserves of performance and a surface that invites your best work to stay awhile.",
    highlights: ["14.2 in. anti-glare canvas", "Lumen S9 processor", "18-hour creative day"],
    highlightNotes: ["A micro-textured panel keeps reflections soft while colour work remains consistent.", "The S9 allocates power quietly between demanding work and background tasks.", "The chassis, battery, and display are designed as a serviceable working set."],
    specs: [
      { label: "Display", value: "14.2 in. 3.2K anti-glare" },
      { label: "Processor", value: "Lumen S9" },
      { label: "Memory", value: "24 GB unified" },
      { label: "Ports", value: "3 × USB‑C / SD" },
    ],
  },
  {
    slug: "halo-mini",
    name: "Halo Mini",
    category: "Home",
    line: "Small form. Full presence.",
    price: 279,
    image: productImages.speaker,
    imageAlt: "A fictional compact graphite speaker on a limestone shelf",
    color: "Mineral grey",
    finish: ["Mineral Grey", "Graphite", "Chalk"],
    storage: ["Standard"],
    eyebrow: "Home technology",
    description:
      "Room-filling, object-sized sound tuned to its surroundings. It speaks only when you ask and keeps the room feeling like yours.",
    highlights: ["Spatial room reading", "Woven mineral acoustic shell", "Private voice wake"],
    highlightNotes: ["A brief calibration tone maps wall distance and soft furnishings in the room.", "The acoustic wrap is made from a repairable recycled-fibre sleeve.", "The wake cue is handled on the speaker, with a physical mute control in reach."],
    specs: [
      { label: "Audio", value: "360° adaptive field" },
      { label: "Microphones", value: "4 far-field array" },
      { label: "Finish", value: "Recycled textile weave" },
      { label: "Connectivity", value: "Wi‑Fi 6E / Thread" },
    ],
  },
  {
    slug: "veil-audio",
    name: "Veil Audio",
    category: "Personal",
    line: "Hear what holds your attention.",
    price: 349,
    image: productImages.orbit,
    imageAlt: "A fictional wearable audio device in a dark blue studio",
    color: "Midnight",
    finish: ["Midnight", "Cloud", "Signal Blue"],
    storage: ["Standard"],
    eyebrow: "Personal technology",
    description:
      "A light, precise listening instrument designed around your attention, not an endless stream of interruption.",
    highlights: ["Layered acoustic veil", "Adaptive stillness mode", "48-hour charging case"],
    highlightNotes: ["Dual paths keep spoken detail present without making the rest of the room disappear.", "A pressure-and-motion read gently reduces interruption when you choose focus.", "The compact case carries four additional charges and uses a replaceable cell."],
    specs: [
      { label: "Drivers", value: "11 mm custom planar" },
      { label: "Weight", value: "4.7 g each" },
      { label: "Battery", value: "10 h / 48 h case" },
      { label: "Protection", value: "IP57" },
    ],
  },
];

export const faqItems = [
  {
    question: "How long does delivery take?",
    answer: "Demo orders are shown as dispatching in 2–4 business days. In a production storefront, live delivery windows would be connected to real fulfilment data.",
  },
  {
    question: "Can I return a Lumen product?",
    answer: "This prototype demonstrates a 30-day considered-trial policy. Returns are intentionally a support conversation, not a hidden workflow.",
  },
  {
    question: "What does private by design mean?",
    answer: "Lumen product concepts prioritize local processing and clear controls. The demo has no account creation, tracking profile, or real payment collection.",
  },
  {
    question: "Where can I see repair information?",
    answer: "Each product would carry an accessible repair and parts guide. For this showcase, the Support team can route a request to the appropriate product guide.",
  },
];

export const money = (amount: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);
