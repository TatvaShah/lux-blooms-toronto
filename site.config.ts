import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Lux Blooms",
  tagline: "Luxury rose bouquets, ramo buchon and veiled bouquets with custom lettering in Vaughan and the GTA.",
  category: "Luxury rose bouquets",
  schemaType: "Florist",
  area: "Vaughan, ON",
  siteUrl: "https://lux-blooms-toronto-ca.vercel.app",

  theme: {
    preset: "floral-elegant",
    colors: { accent: "#b5566a" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Luxury rose bouquets in Vaughan and the GTA",
    headline: "Luxury rose bouquets, made for unforgettable moments",
    subhead: "Lux Blooms creates premium rose bouquets in Vaughan and across the GTA: ramo buchon of 50 to 100 roses, veiled bouquets with personalized lettering, and add ons such as custom banners, baby's breath initials and crystals. Pre-order only. DM to order. Pickup in Vaughan, delivery available across the GTA.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/luxbloomstoronto" },
    images: [
      { src: "/images/post-4.jpg", alt: "A round bouquet of pink and white roses with baby's breath by Lux Blooms", width: 3024, height: 4032 },
      { src: "/images/post-5.jpg", alt: "A round bouquet of red roses wrapped in black with a My Wife ribbon by Lux Blooms", width: 1292, height: 1689 },
      { src: "/images/post-16.jpg", alt: "A bouquet of pink and white roses with baby's breath in pearl mesh by Lux Blooms", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Ramo buchon of 50 to 100 premium roses",
    "Veiled bouquets with personalized lettering on the veil",
    "Add ons: custom banners, baby's breath initials and crystals",
    "Pickup in Vaughan, delivery across the GTA",
  ],

  about: {
    title: "Welcome to Lux Blooms",
    body: [
      "Lux Blooms creates luxury rose bouquets in Vaughan and across the GTA, with premium roses and custom designs, made for unforgettable moments.",
      "Our ramo buchon bouquets come in 50 or 100 premium roses, in pink, red or blush. Veiled Bouquets drape our signature roses in sheer tulle, tied with satin ribbon and personalized with your choice of lettering on the veil, such as an anniversary date, a name, or a few words only they would understand. Pre-order only. DM Lux Blooms to order.",
    ],
    image: { src: "/images/post-5.jpg", alt: "A round bouquet of red roses wrapped in black with a My Wife ribbon by Lux Blooms", width: 1292, height: 1689 },
  },

  menu: {
    label: "Bouquets",
    title: "Bouquets and add ons",
    variant: "list",
    showPrices: false,
    priceNote: "Pre-order only. DM to order. Pickup in Vaughan, delivery available across the GTA.",
    groups: [
      {
        title: "Rose bouquets",
        items: [
          { name: "Ramo buchon, 50 premium roses", description: "Pink or red premium roses, with add ons such as a custom banner or a baby's breath initial." },
          { name: "Ramo buchon, 100 red premium roses", description: "One hundred red premium roses, with crystals as an add on." },
          { name: "75 pink and white roses", description: "Premium pink and white roses accented with baby's breath, wrapped in our signature pearl mesh." },
          { name: "50 blush pink and ivory roses", description: "Hand arranged with sprigs of fresh eucalyptus and finished in a sheer pink wrap." },
          { name: "Veiled Bouquets", description: "Signature roses draped in sheer tulle, tied with satin ribbon and personalized with your choice of lettering on the veil." },
        ],
      },
      {
        title: "Add ons",
        items: [
          { name: "Custom banner", description: "A personalized banner across the bouquet." },
          { name: "Baby's breath initial or ring", description: "An initial or ring detail made of baby's breath." },
          { name: "Crystals", description: "Crystal accents for a little extra sparkle." },
        ],
      },
    ],
    footnote: "Pre-order only. DM to order. Pickup in Vaughan, delivery available across the GTA.",
  },

  gallery: {
    title: "Recent bouquets",
    items: [
      { src: "/images/post-4.jpg", width: 3024, height: 4032, alt: "A round bouquet of pink and white roses with baby's breath by Lux Blooms", caption: "Pink and white roses", href: "https://www.instagram.com/p/DgYyO0kCN94/" },
      { src: "/images/post-5.jpg", width: 1292, height: 1689, alt: "A round bouquet of red roses wrapped in black with a My Wife ribbon by Lux Blooms", caption: "Red roses with a My Wife ribbon", href: "https://www.instagram.com/p/DgGkUa8kUUN/" },
      { src: "/images/post-16.jpg", width: 720, height: 1280, alt: "A bouquet of pink and white roses with baby's breath in pearl mesh by Lux Blooms", caption: "Pink and white roses in pearl mesh", href: "https://www.instagram.com/p/De4QPHnRM07/" },
      { src: "/images/post-6.jpg", width: 1320, height: 1725, alt: "A bouquet of red roses with a Happy Anniversary banner by Lux Blooms", caption: "Red roses, Happy Anniversary", href: "https://www.instagram.com/p/DgGkUa8kUUN/" },
      { src: "/images/post-12.jpg", width: 3072, height: 4096, alt: "A round bouquet of pink roses with a Happy Anniversary banner and baby's breath border by Lux Blooms", caption: "Pink roses with a baby's breath border", href: "https://www.instagram.com/p/De4QrWUkV8H/" },
      { src: "/images/post-19.jpg", width: 720, height: 1280, alt: "A bouquet of red roses with a baby's breath initial J by Lux Blooms", caption: "Red roses with a baby's breath initial", href: "https://www.instagram.com/p/De4P65ORWqU/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "luxbloomstoronto",
    embeds: ["https://www.instagram.com/p/DgYyO0kCN94/", "https://www.instagram.com/p/DgGkUa8kUUN/", "https://www.instagram.com/p/De4QPHnRM07/"],
  },

  order: {
    label: "How to order",
    title: "Pre-order your bouquet",
    intro: "Pre-order only. DM Lux Blooms to order, with your bouquet, preferred colours and date. Pickup in Vaughan, delivery available across the GTA.",
    headerCtaLabel: "DM to order",
    dmMessage: "Hi Lux Blooms! I would like to pre-order a bouquet.\nBouquet:\nColours:\nDate:\nPickup in Vaughan or delivery:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/luxbloomstoronto" },
    ],
    note: "Pickup in Vaughan, delivery available across the GTA.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "Pre-order only. DM Lux Blooms on Instagram to order." },
    { q: "Do you deliver?", a: "Yes. Pickup is in Vaughan, and delivery is available across the GTA." },
    { q: "Can I personalize a bouquet?", a: "Yes. Add a custom banner, a baby's breath initial, or crystals, or choose a Veiled Bouquet with personalized lettering on the veil." },
  ],

  contact: {
    title: "Contact",
    area: "Vaughan, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/luxbloomstoronto/" },
    ],
  },

  seo: {
    title: "Lux Blooms | Luxury rose bouquets in Vaughan and the GTA",
    description: "Luxury rose bouquets in Vaughan and the GTA: ramo buchon of 50 to 100 premium roses, veiled bouquets with custom lettering, banners and crystals. Pre-order by DM.",
    keywords: ["Lux Blooms", "Vaughan rose bouquet", "ramo buchon GTA", "veiled bouquet Toronto"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
