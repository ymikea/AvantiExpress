// Edit this file to change copy, contact details and images. All values are placeholders.
const img = (seed: string, w = 800, h = 600) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const site = {
  name: "Avanti Express",
  tagline: "Money transfer, made effortless.",
  email: "hello@example.com",
  phone: "+1 (555) 010-2030",
  whatsapp: "15550102030",
  address: "100 Harbor Way, Suite 4, Your City",
  hours: [
    ["Saturday – Thursday", "8:00 AM – 6:00 PM"],
    ["Friday", "Closed"],
  ],
};

export const nav = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About Us" },
  { href: "#locations", label: "Locations" },
  { href: "#contact", label: "Contact" },
];

export const destinations = [
  { name: "London", src: img("avanti-london", 600, 760) },
  { name: "Nairobi", src: img("avanti-nairobi", 600, 760) },
  { name: "Toronto", src: img("avanti-toronto", 600, 760) },
  { name: "Sydney", src: img("avanti-sydney", 600, 760) },
];

export const why = [
  { title: "Fast", text: "Transfers are available when you need them.", icon: "bolt" },
  { title: "Secure", text: "Modern technology safeguards every transfer.", icon: "shield" },
  { title: "Private", text: "Your data stays in safe hands.", icon: "lock" },
] as const;

export const advantages = [
  { title: "Global reach", text: "Send to many destinations worldwide.", icon: "globe" },
  { title: "Low fees", text: "Competitive fees and exchange rates.", icon: "tag" },
  { title: "Instant notifications", text: "Know the moment money arrives.", icon: "bell" },
  { title: "24/7 support", text: "Friendly help whenever you need it.", icon: "chat" },
] as const;

export const services = [
  { title: "Send Money", text: "Send cash to multiple locations for pickup." },
  { title: "Cash Pickup", text: "Collect cash from locations around the world." },
  { title: "Bank Transfer", text: "Send funds securely to bank accounts." },
  { title: "Mobile Money", text: "Transfer money to mobile wallets." },
  { title: "Currency Exchange", text: "Exchange currencies at competitive rates." },
];

export const aboutImg = img("avanti-community", 900, 800);

// Placeholder slots: replace with partners you actually work with.
export const partners = [
  "Partner One", "Partner Two", "Partner Three", "Partner Four",
  "Partner Five", "Partner Six", "Partner Seven", "Partner Eight",
];
