export const SALON = {
  name: "Noble Evergreen Unisex Salon",
  short: "Noble Evergreen",
  phone: "+919900000000",
  phoneDisplay: "+91 99000 00000",
  whatsapp: "919900000000",
  address: [
    "Adarsh Nagar 7th Main, 1st Cross",
    "NH-207, Above Domino's Pizza",
    "Malur, Karnataka 563130",
  ],
  hours: "9:00 AM – 9:00 PM · Open Every Day",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  mapsQuery: "Adarsh+Nagar+7th+Main+NH-207+Malur+Karnataka+563130",
};

export const waLink = (message: string) =>
  `https://wa.me/${SALON.whatsapp}?text=${encodeURIComponent(message)}`;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Packages", href: "#packages" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export type Service = {
  name: string;
  desc: string;
  price: number;
  icon: string;
  group: "Hair" | "Grooming" | "Skin" | "Hands & Feet" | "Makeup";
};

export const SERVICES: Service[] = [
  {
    name: "Haircut",
    desc: "Precision cuts shaped to your face and lifestyle.",
    price: 150,
    icon: "Scissors",
    group: "Hair",
  },
  {
    name: "Hair Styling",
    desc: "Blow-dry, curls and event-ready finishes.",
    price: 300,
    icon: "Wind",
    group: "Hair",
  },
  {
    name: "Hair Spa",
    desc: "Deep nourishment ritual for shine and strength.",
    price: 700,
    icon: "Droplets",
    group: "Hair",
  },
  {
    name: "Hair Colour",
    desc: "Global, highlights and balayage with premium colour.",
    price: 1200,
    icon: "Palette",
    group: "Hair",
  },
  {
    name: "Hair Smoothening",
    desc: "Frizz-free, silky, effortlessly manageable hair.",
    price: 2500,
    icon: "Waves",
    group: "Hair",
  },
  {
    name: "Keratin Treatment",
    desc: "Salon-grade keratin for glass-smooth results.",
    price: 3000,
    icon: "Sparkles",
    group: "Hair",
  },
  {
    name: "Scalp Treatment",
    desc: "Targeted care for dandruff and hair fall.",
    price: 800,
    icon: "ShieldCheck",
    group: "Hair",
  },
  {
    name: "Beard Styling",
    desc: "Sharp, sculpted beard lines that suit you.",
    price: 150,
    icon: "UserRound",
    group: "Grooming",
  },
  {
    name: "Beard Trim",
    desc: "Clean maintenance trim with hot towel finish.",
    price: 100,
    icon: "Scissors",
    group: "Grooming",
  },
  {
    name: "Shaving",
    desc: "Classic close shave with soothing aftercare.",
    price: 100,
    icon: "Sparkle",
    group: "Grooming",
  },
  {
    name: "Facial",
    desc: "Brightening facials tailored to your skin type.",
    price: 600,
    icon: "Flower2",
    group: "Skin",
  },
  {
    name: "Hydra Facial",
    desc: "Advanced hydration, extraction and glow boost.",
    price: 1800,
    icon: "Droplet",
    group: "Skin",
  },
  {
    name: "Cleanup",
    desc: "Quick deep-cleanse reset for tired skin.",
    price: 400,
    icon: "Wand2",
    group: "Skin",
  },
  {
    name: "Skin Treatments",
    desc: "Pigmentation, acne and anti-ageing programmes.",
    price: 1500,
    icon: "HeartPulse",
    group: "Skin",
  },
  {
    name: "Pedicure",
    desc: "Relaxing foot ritual with polish and massage.",
    price: 500,
    icon: "Footprints",
    group: "Hands & Feet",
  },
  {
    name: "Crystal Pedicure",
    desc: "Our signature crystal-infused luxury pedicure.",
    price: 900,
    icon: "Gem",
    group: "Hands & Feet",
  },
  {
    name: "Manicure",
    desc: "Groomed nails, cuticle care and hand massage.",
    price: 400,
    icon: "Hand",
    group: "Hands & Feet",
  },
  {
    name: "Threading",
    desc: "Precise brow and face threading in minutes.",
    price: 30,
    icon: "Minus",
    group: "Skin",
  },
  {
    name: "Waxing",
    desc: "Gentle premium wax for silky-smooth skin.",
    price: 250,
    icon: "Feather",
    group: "Skin",
  },
  {
    name: "Bridal Makeup",
    desc: "HD bridal artistry for your biggest day.",
    price: 8000,
    icon: "Crown",
    group: "Makeup",
  },
  {
    name: "Party Makeup",
    desc: "Camera-ready glam for every celebration.",
    price: 2000,
    icon: "PartyPopper",
    group: "Makeup",
  },
];

export const WHY_US = [
  {
    title: "Certified Professionals",
    desc: "Trained stylists with years of salon-floor craft.",
    icon: "Award",
  },
  {
    title: "Premium Hygiene",
    desc: "Sterilised tools and single-use essentials, always.",
    icon: "ShieldCheck",
  },
  {
    title: "Luxury Ambience",
    desc: "A calm, elegant space designed to slow you down.",
    icon: "Sparkles",
  },
  {
    title: "Latest Trends",
    desc: "Global looks, adapted for Indian hair and skin.",
    icon: "TrendingUp",
  },
  {
    title: "Affordable Luxury",
    desc: "Five-star experience at honest local pricing.",
    icon: "BadgeIndianRupee",
  },
  {
    title: "High Quality Products",
    desc: "Only trusted professional brands touch your hair.",
    icon: "PackageCheck",
  },
  {
    title: "Customer Satisfaction",
    desc: "171+ happy clients and a 4.9 star rating.",
    icon: "Heart",
  },
];

export const PACKAGES = [
  {
    name: "Silver",
    tag: "Membership",
    price: "₹2,499",
    period: "/ 3 months",
    perks: [
      "10% off all services",
      "2 free threading sessions",
      "Priority weekday slots",
      "Birthday haircut on us",
    ],
    featured: false,
  },
  {
    name: "Gold",
    tag: "Most Loved",
    price: "₹4,999",
    period: "/ 6 months",
    perks: [
      "20% off all services",
      "1 complimentary hair spa",
      "Free cleanup every month",
      "Priority weekend slots",
      "Exclusive festival offers",
    ],
    featured: true,
  },
  {
    name: "Platinum",
    tag: "Membership",
    price: "₹8,999",
    period: "/ 12 months",
    perks: [
      "30% off all services",
      "Crystal pedicure quarterly",
      "1 keratin or smoothening session",
      "Dedicated senior stylist",
      "Guest passes for family",
    ],
    featured: false,
  },
];

export const OFFER_CARDS = [
  {
    title: "Bridal Packages",
    desc: "Pre-bridal glow programme, trial look, engagement and wedding day artistry.",
    price: "From ₹14,999",
    icon: "Crown",
  },
  {
    title: "Groom Packages",
    desc: "Grooming, facials, beard sculpting and wedding day styling for the groom.",
    price: "From ₹6,999",
    icon: "UserRound",
  },
  {
    title: "Festival Offers",
    desc: "Seasonal Diwali, Ugadi and New Year combos for the whole family.",
    price: "Up to 30% off",
    icon: "Gift",
  },
  {
    title: "Student Discounts",
    desc: "Flat 15% off on haircuts, styling and grooming with a valid student ID.",
    price: "Flat 15% off",
    icon: "GraduationCap",
  },
];

export const TESTIMONIALS = [
  {
    name: "Divya Sharma",
    role: "Bridal client",
    text: "My bridal makeup was flawless from morning till the last photo. The team was patient, warm and truly professional.",
    rating: 5,
  },
  {
    name: "Karthik Reddy",
    role: "Regular client",
    text: "Best haircut and beard styling in Malur, hands down. The ambience feels like a big city salon but the pricing is fair.",
    rating: 5,
  },
  {
    name: "Anitha Rao",
    role: "Crystal pedicure",
    text: "The crystal pedicure is pure indulgence. Spotless hygiene and such a relaxing hour. I go back every month now.",
    rating: 5,
  },
  {
    name: "Mohammed Irfan",
    role: "Hair colour",
    text: "They matched exactly the shade I wanted and explained the aftercare properly. Colour still looks fresh weeks later.",
    rating: 5,
  },
  {
    name: "Sneha Kulkarni",
    role: "Keratin treatment",
    text: "My hair has never been this smooth. Zero frizz through the monsoon — worth every rupee.",
    rating: 5,
  },
  {
    name: "Prakash Gowda",
    role: "Family visits",
    text: "We come as a family and everyone leaves happy. Kids, ladies, men — they handle all of it beautifully.",
    rating: 5,
  },
];

export const TEAM = [
  {
    name: "Naveen Kumar",
    role: "Founder & Creative Director",
    bio: "12+ years shaping signature cuts and building Malur's most-loved salon.",
  },
  {
    name: "Priya Nair",
    role: "Senior Hair Stylist",
    bio: "Colour and balayage specialist trained in global styling techniques.",
  },
  {
    name: "Ayesha Khan",
    role: "Beauty Therapist",
    bio: "Bridal and party makeup artist with an eye for luminous, natural finishes.",
  },
  {
    name: "Rahul Menon",
    role: "Skin Expert",
    bio: "Hydra facial and advanced skin programme specialist for all skin types.",
  },
];
