// Central, editable site configuration. Update contact, licensing and stats here.
const img = (seed: string, w = 800, h = 600) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

// Unsplash photo by ID (redirects to the image file).
const unsplash = (id: string) => `https://unsplash.com/photos/${id}/download?force=true`;

export const site = {
  name: "Avanti Express",
  tagline: "Fast, transparent money transfer for families and businesses.",
  email: "Avantixpress@gmail.com",
  phone: "206-420-8563",
  whatsapp: "12064208563",
  address: "245 SW 152nd St, Ste B, Burien, WA 98166",
  // Shown in the footer when not empty, e.g. "Licensed money service business · Reg. No. 123456"
  licence: "",
  hours: [
    ["Mon – Fri", "10:30 AM – 7:00 PM"],
    ["Sat – Sun", "Closed"],
  ],
  social: [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "X", href: "#" },
  ],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/locations", label: "Locations" },
  { href: "/contact", label: "Contact" },
];

export const destinations = [
  { name: "Ethiopia", src: unsplash("-C5cJ41YPDg") },
  { name: "Eritrea", src: unsplash("t85pKpB5Zf4") },
  { name: "Dubai", src: unsplash("Fr6zexbmjmc") },
  { name: "Uganda", src: unsplash("KWHsl_llyvc") },
  { name: "South Sudan", src: unsplash("gzNz8Xjd5Kk") },
];


export const why = [
  { title: "Fast", text: "Transfers are available for pickup or deposit within minutes in most corridors.", icon: "bolt" },
  { title: "Secure", text: "Bank-grade encryption and identity checks protect every transfer.", icon: "shield" },
  { title: "Privacy", text: "We never sell your data. What you share stays between you and us.", icon: "lock" },
] as const;

export const advantages = [
  { title: "Global reach", text: "Payout partners across multiple continents.", icon: "globe" },
  { title: "Low fees", text: "Clear, competitive fees and fair exchange rates.", icon: "tag" },
  { title: "Instant notifications", text: "Get updates the moment money is sent and received.", icon: "bell" },
  { title: "24/7 support", text: "Real people ready to help, any time you need us.", icon: "headset" },
] as const;

export const services = [
  {
    title: "Send Money", icon: "send",
    text: "Send cash to multiple locations for pickup.",
    long: "Send money to loved ones or business partners in minutes. Choose the amount, pick the payout method and we handle the rest.",
    features: ["Competitive, upfront fees", "Same-day availability in most corridors", "Reference number for easy tracking"],
  },
  {
    title: "Cash Pickup", icon: "banknote",
    text: "Collect cash from locations around the world.",
    long: "Recipients collect cash at a convenient payout location with a reference number and valid ID.",
    features: ["Convenient payout points", "Extended opening hours", "No bank account needed"],
  },
  {
    title: "Bank Transfer", icon: "landmark",
    text: "Send funds securely to bank accounts.",
    long: "Deposit directly into a recipient's bank account, ideal for rent, tuition, salaries and supplier payments.",
    features: ["Direct-to-bank deposits", "Fully traceable payments", "Higher transfer limits"],
  },
  {
    title: "Mobile Money", icon: "smartphone",
    text: "Transfer money to mobile wallets.",
    long: "Top up mobile wallets instantly so family can pay bills, shop and send money on, straight from their phone.",
    features: ["Instant wallet credit", "Major mobile networks", "SMS confirmation to the recipient"],
  },
  {
    title: "Currency Exchange", icon: "exchange",
    text: "Exchange currencies at competitive rates.",
    long: "Convert between major currencies at transparent rates with no hidden margins, in branch or alongside a transfer.",
    features: ["Transparent daily rates", "Major world currencies", "Quick in-branch service"],
  },
] as const;

export const steps = [
  { title: "Tell us where", text: "Choose the destination and how your recipient wants to be paid." },
  { title: "Pay and confirm", text: "Pay securely and get a reference number straight away." },
  { title: "Money arrives", text: "Your recipient collects cash, or the funds land in their account or wallet." },
] as const;

export const aboutImg = img("avanti-community", 900, 800);
export const storyImg = img("avanti-story", 900, 700);

export const stats = [
  { value: "5", label: "Destinations served" },
  { value: "Same-day", label: "Availability in most corridors" },
  { value: "3", label: "Ways to pay out: cash, bank, mobile" },
  { value: "24/7", label: "Customer support" },
];

export const timeline = [
  { year: "Day one", title: "A single corridor", text: "We started by connecting one community with its families back home, built on personal relationships and word of mouth." },
  { year: "Growing", title: "More corridors, more partners", text: "Agent partnerships and bank integrations opened new destinations and made cash, bank and mobile payouts available side by side." },
  { year: "Today", title: "Digital-first and secure", text: "Modern identity checks, encrypted systems and real-time notifications now sit behind every transfer we process." },
] as const;

export const promise = [
  { title: "Transparent FX rates", text: "You see the rate and every fee before you send. No hidden margins.", icon: "scale" },
  { title: "Fast settlement", text: "Most transfers reach recipients within minutes, not days.", icon: "bolt" },
  { title: "Data privacy", text: "Your information is encrypted and never sold to third parties.", icon: "lock" },
  { title: "AML / KYC compliance", text: "Strict identity verification and monitoring keep the network safe.", icon: "badge" },
] as const;

export const values = [
  { title: "Trust & Integrity", text: "We do what we say, and we are open about how we do it.", icon: "handshake" },
  { title: "Speed & Reliability", text: "Every minute matters when family is waiting.", icon: "bolt" },
  { title: "Regulatory Compliance", text: "We follow the rules that keep customers and the network protected.", icon: "badge" },
  { title: "Customer-First Support", text: "Friendly, knowledgeable people who pick up when you call.", icon: "headset" },
  { title: "Global Accessibility", text: "Cash, bank and mobile options so anyone can receive money.", icon: "globe" },
] as const;

export const locations = [
  { city: "Ethiopia", region: "East Africa", text: "Send money to family and businesses across Ethiopia." },
  { city: "Eritrea", region: "East Africa", text: "Reliable transfers to loved ones in Eritrea." },
  { city: "Dubai", region: "United Arab Emirates", text: "Fast transfers to Dubai for family and commercial payments." },
  { city: "Uganda", region: "East Africa", text: "Send money to recipients across Uganda." },
  { city: "South Sudan", region: "East Africa", text: "Get money to family and partners in South Sudan." },
];

// Illustrative partner names shown in the marquee. Replace with the partners you actually work with.
export const partners = [
  "Harbor Bank", "Sahel Mobile", "Meridian Pay", "Crescent Exchange",
  "BlueNile Wallet", "Atlas Remit", "Northgate Trust", "Kora Financial",
];
