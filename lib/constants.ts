export const brand = {
  name: "Guruji Lifestyle & Wellness Coach",
  tagline: "Better Health Now - Ask Me How",
  credibility: "Roz Free Zoom Sessions - FSSAI Licensed - Herbalife Authorized",
  scrollHint: "Scroll karo, jaano kaise badlegi zindagi",
  heroBadge: "100% Free Guidance",
  whatsappHref: "https://whatsapp.com/channel/0029VbBbT0mKrWQvkMzT4q3W",
};

export const aboutCopy = {
  title: "Better Health Now - Ask Me How",
  description:
    "Free guidance ke saath practical nutrition coaching, healthy routine building, aur daily support milega. Yeh space un logon ke liye hai jo discipline, energy aur better lifestyle chahte hain bina confusion ke.",
};

export const trustBadges = [
  { icon: "CheckCircle2", label: "FSSAI Licensed" },
  { icon: "Leaf", label: "Herbalife Authorized Seller" },
  { icon: "Dumbbell", label: "Certified Wellness Coach" },
] as const;

export const sessionCards = [
  { icon: "Sunrise", title: "Morning Session", time: "7 AM to 8 AM" },
  { icon: "MoonStar", title: "Evening Session", time: "7 PM to 8 PM" },
] as const;

export const learnChips = [
  "Nutrition",
  "Hydration",
  "Lifestyle Habits",
  "Product Guidance",
] as const;

export const transformations = [
  {
    name: "Priya S., Delhi",
    result: "Lost 8kg in 3 months",
    quote: "Bahut energy aa gayi!",
  },
  {
    name: "Rahul M., Noida",
    result: "Gained muscle in 6 weeks",
    quote: "Protein shake ne kaam kar diya!",
  },
  {
    name: "Sunita K., Mumbai",
    result: "Sugar level controlled",
    quote: "Doctor bhi impressed hain!",
  },
  {
    name: "Amit T., Lucknow",
    result: "Lost 12kg in 4 months",
    quote: "Best decision tha join karna!",
  },
] as const;

export const products = [
  {
    name: "Formula 1 Nutritional Shake Mix",
    description:
      "Meal replacement shake with 21 essential vitamins & minerals. Perfect for weight management - tasty aur nutritious!",
    variant: "Kulfi / Chocolate / Mango",
    imageSrc: "/images/Formula 1 Nutritional Shake Mix.jpg",
  },
  {
    name: "Personalized Protein Powder (Formula 3)",
    description:
      "83% pure protein per serving, no added sugar, no fat. Lean muscle support karo bina hunger ke.",
    variant: "Lean Muscle Support",
    imageSrc: "/images/Personalized Protein Powder (Formula 3).png",
  },
  {
    name: "Afresh Energy Drink Mix",
    description:
      "Antioxidant-rich herbal energy drink with ginger & guarana extract. Zero sugar - instant energy, zero crash.",
    variant: "Daily Energy",
    imageSrc: "/images/Afresh Energy Drink Mix.png",
  },
  {
    name: "Herbal Aloe Concentrate",
    description:
      "Soothing aloe vera drink for gut health and digestion. Roz piyo, andar se saaf raho.",
    variant: "Gut Health",
    imageSrc: "/images/Herbal Aloe Concentrate.jpg",
  },
  {
    name: "Formula 2 Multivitamin Complex",
    description:
      "Daily multivitamin with essential nutrients to fill dietary gaps. Ek tablet - poora din ka nutrition support.",
    variant: "Everyday Essentials",
    imageSrc: "/images/Formula 2 Multivitamin Complex.jpg",
  },
  {
    name: "Herbalife SKIN Range",
    description:
      "Science-backed skincare with antioxidants and botanicals. Andar se healthy, bahar se glowing.",
    variant: "Inner + Outer Care",
    imageSrc: "/images/Herbalife SKIN Range.png",
  },
] as const;

export const footerTrustItems = [
  "FSSAI Licensed",
  "Herbalife Authorized",
  "Free Zoom Daily",
] as const;
