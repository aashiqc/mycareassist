/**
 * Single source of truth for Care Assist Kerala business content.
 * All components import from here so contact details, services, and
 * copy stay consistent across the site.
 */

export const site = {
  name: "Care Assist Kerala",
  shortName: "Care Assist",
  tagline: "Your Well-Being is Our Highest Priority",
  description:
    "Professional, compassionate home care services in Chittarikkal, Kasaragod — trusted caregivers for elderly and patient care, available 24/7.",
  url: "https://careassistkerala.example.com",
  regNo: "KD 178/19",
  phone: "+91 82818 63328",
  phoneHref: "tel:+918281863328",
  whatsappHref: "https://wa.me/918281863328",
  // Primary inbox (used for form follow-ups / metadata)
  email: "info@mycareassist.in",
  emailHref: "mailto:info@mycareassist.in",
  // All published contact addresses, rendered in footer + contact page
  emails: [
    { address: "info@mycareassist.in", href: "mailto:info@mycareassist.in" },
    { address: "danish@mycareassist.in", href: "mailto:danish@mycareassist.in" },
  ],
  address: {
    line1: "II - 1162 City Mall",
    line2: "East Eleri, Chittarikkal",
    line3: "Kasaragod - 671326",
  },
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Chittarikkal+Kasaragod+Kerala",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
] as const;

export type Service = {
  title: string;
  description: string;
  /** Lucide-style icon key, mapped to inline SVG in the component */
  icon: "elderly" | "patient" | "clock" | "nursing" | "home" | "shield";
};

export const services: Service[] = [
  {
    title: "Elderly Care",
    description:
      "Compassionate, dignified day-to-day support for seniors at home — companionship, mobility help, and personal care.",
    icon: "elderly",
  },
  {
    title: "Patient Care",
    description:
      "Trained caregivers for post-hospital recovery, chronic illness, and bedridden patient support at home.",
    icon: "patient",
  },
  {
    title: "24/7 Assistance",
    description:
      "Reliable round-the-clock caregivers and rapid response, whenever your family needs us most.",
    icon: "clock",
  },
  {
    title: "Home Nursing",
    description:
      "Skilled nursing at home — wound care, injections, vitals monitoring, and medication management.",
    icon: "nursing",
  },
  {
    title: "Post-Operative Care",
    description:
      "Structured recovery support after surgery, including hygiene assistance and physiotherapy follow-up.",
    icon: "home",
  },
  {
    title: "Trusted & Verified",
    description:
      "Background-checked, professionally trained staff. Registered service (Reg No: KD 178/19) you can rely on.",
    icon: "shield",
  },
];

export const stats = [
  { value: "500+", label: "Families Served" },
  { value: "50+", label: "Trained Caregivers" },
  { value: "24/7", label: "Availability" },
  { value: "6+", label: "Years of Care" },
] as const;
