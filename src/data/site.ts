export const SITE = {
  name: "The Studio Worcester",
  shortName: "The Studio",
  city: "Worcester",
  tagline: "All your hair & beauty treatments under one roof.",
  phone: "+44 1905 923262",
  phoneHref: "tel:+441905923262",
  address: "9 Trinity St, Worcester WR1 2PW, United Kingdom",
  addressShort: "9 Trinity St, Worcester",
  postcode: "WR1 2PW",
  instagramHandle: "the_studio_worcester",
  instagramUrl: "https://www.instagram.com/the_studio_worcester/",
  facebookUrl:
    "https://www.facebook.com/search/top?q=The%20Studio%20Worcester",
  bookingUrl: "https://myappoint.co.uk/the-studio-worcester",
  mapsEmbed:
    "https://www.google.com/maps?q=9%20Trinity%20St%2C%20Worcester%20WR1%202PW&output=embed",
  mapsUrl:
    "https://www.google.com/maps/search/The+Studio+Worcester+9+Trinity+St+Worcester",
  googleReviewsUrl:
    "https://www.google.com/maps/search/The+Studio+Worcester+9+Trinity+St+Worcester",
  rating: "5.0",
  reviewCount: 24,
  followers: "2.6K+",
};

export const IMAGES = {
  hero: "https://images.pexels.com/photos/7750124/pexels-photo-7750124.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1920&h=1280",
  aboutMain:
    "https://images.pexels.com/photos/20263237/pexels-photo-20263237.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1100",
  aboutSmall:
    "https://images.pexels.com/photos/7750124/pexels-photo-7750124.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=700&h=860",
  interiorAlt:
    "https://images.pexels.com/photos/7750120/pexels-photo-7750120.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=1200&h=800",
  glowwa:
    "https://images.pexels.com/photos/7428100/pexels-photo-7428100.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1100",
  blowdry:
    "https://images.pexels.com/photos/14615063/pexels-photo-14615063.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1100",
  shelves:
    "https://images.pexels.com/photos/3993121/pexels-photo-3993121.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1100",
  blonde:
    "https://images.pexels.com/photos/9158212/pexels-photo-9158212.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1100",
  nails:
    "https://images.pexels.com/photos/34885844/pexels-photo-34885844.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1100",
  products:
    "https://images.pexels.com/photos/8467957/pexels-photo-8467957.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1100",
};

export type ServiceItem = { name: string; blurb: string; icon: string };

export type ServiceGroup = {
  category: string;
  note: string;
  icon: string;
  items: ServiceItem[];
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    category: "Colour & Light",
    note: "Bespoke colour, crafted around you",
    icon: "palette",
    items: [
      { name: "Hair Colouring", blurb: "Full, root & creative colour", icon: "palette" },
      { name: "Balayage", blurb: "Soft, sun-kissed, lived-in colour", icon: "brush" },
      { name: "Hair Highlights", blurb: "Bespoke foils & baby lights", icon: "sun" },
      { name: "Hair Extensions", blurb: "Length & volume, blended to you", icon: "layers" },
    ],
  },
  {
    category: "Styling & Finishing",
    note: "Leaving the chair feeling your best",
    icon: "sparkles",
    items: [
      { name: "Hairstyling", blurb: "Cuts & restyles for every texture", icon: "scissors" },
      { name: "Blow Dry", blurb: "Sleek, bouncy, runway-ready", icon: "wind" },
      { name: "Updos", blurb: "Events, weddings & occasions", icon: "crown" },
      { name: "Curly Hair", blurb: "Curl-specific cuts & styling", icon: "waves" },
    ],
  },
  {
    category: "Grooming & Care",
    note: "Little touches, big difference",
    icon: "heart",
    items: [
      { name: "Fringe Trim", blurb: "The perfect fringe, fast", icon: "scissors" },
      { name: "Beard Trim", blurb: "Sharp lines & soft edges", icon: "brush" },
      { name: "Children's Cuts", blurb: "Patient, gentle & fun", icon: "baby" },
      { name: "Hair Hydration", blurb: "Deep nourishing treatments", icon: "droplets" },
    ],
  },
  {
    category: "Beauty & Beyond",
    note: "Hair, brows, skin & more",
    icon: "flower",
    items: [
      { name: "Eyebrow Threading", blurb: "Precise, natural shaping", icon: "eye" },
      { name: "Body Waxing", blurb: "Smooth results, less ouch", icon: "feather" },
      { name: "Pedicure", blurb: "Feet-first relaxation", icon: "footprints" },
    ],
  },
];

export const REVIEWS = [
  {
    quote: "Really nice relaxing and chilled place.",
    name: "Google review",
    detail: "Lovely atmosphere from the moment you walk in.",
  },
  {
    quote: "The staff are all lovely and always make you feel at home.",
    name: "Google review",
    detail: "Friendly, welcoming and so easy to chat to.",
  },
  {
    quote: "Trimmed my fringe for an incredible price.",
    name: "Google review",
    detail: "Quick, precise and brilliant value.",
  },
];

export const RATING_BARS = [
  { stars: 5, count: 23 },
  { stars: 4, count: 1 },
  { stars: 3, count: 0 },
  { stars: 2, count: 0 },
  { stars: 1, count: 0 },
];

export type Post = {
  image: string;
  caption: string;
  time: string;
  likes: string;
  tag: string;
};

export const POSTS: Post[] = [
  {
    image: IMAGES.glowwa,
    caption:
      "✨ Some of The Studio girlies recently enjoyed a fun-filled day learning all things GLOWWA! ✨ We're so excited that GLOWWA has officially landed at The Studio — and we can't wait for all of you to try it. 🌿",
    time: "A week ago",
    likes: "148",
    tag: "GLOWWA",
  },
  {
    image: IMAGES.blowdry,
    caption:
      "✨ FREE Hair Treatment with Every Wash & Blow Dry booked with our junior stylists ✨ Treat your hair to the care it deserves! 🤍 Book a Wash & Blow Dry with one of our talented junior stylists — free treatment included.",
    time: "2 weeks ago",
    likes: "96",
    tag: "Offer",
  },
  {
    image: IMAGES.blonde,
    caption:
      "Blended Blonde ✨ — Half head of bespoke baby highlights by our girlie @char.the.hairdesigner. Soft, sunkissed, made for you. #babylights #worcesterhair",
    time: "2 weeks ago",
    likes: "204",
    tag: "Colour",
  },
  {
    image: IMAGES.nails,
    caption:
      "Super Mario 🍄 — CAN WE TAKE A MINUTE!!!!!🔥 Clarice continues to get better & better!!… absolutely mind blown by this set! 🔥🔥🔥 @_byclarice",
    time: "2 weeks ago",
    likes: "312",
    tag: "Nails",
  },
  {
    image: IMAGES.shelves,
    caption:
      "Have you purchased your STRAWA/STUDIO travel cup yet!? — Limited addition ✨ @strawauk — hot & cold tumbler, made for your everyday. #getyourstoday",
    time: "3 weeks ago",
    likes: "77",
    tag: "Merch",
  },
  {
    image: IMAGES.products,
    caption:
      "✨ BIG NEWS AT THE STUDIO! ✨ We are so excited to announce that The Studio is now an official Glowwa Stockist! 🌿🤍 Healthy, beautiful hair starts from within, and that's exactly why we've brought GLOWWA to Trinity Street.",
    time: "3 weeks ago",
    likes: "188",
    tag: "GLOWWA",
  },
];

export const HOURS = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday", time: "From 9:00 am" },
  { day: "Wednesday", time: "From 9:00 am" },
  { day: "Thursday", time: "From 9:00 am" },
  { day: "Friday", time: "From 9:00 am" },
  { day: "Saturday", time: "From 9:00 am" },
  { day: "Sunday", time: "Closed" },
];
