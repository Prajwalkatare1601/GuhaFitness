export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface StatItem {
  id: string;
  targetNumber: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface GymPillar {
  id: string;
  title: string;
  description: string;
}

export interface TrainingProgram {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
}

export interface GalleryFrame {
  id: string;
  index: string;
  label: string;
  zone: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export interface TrainerDemo {
  id: string;
  name: string;
  role: string;
  specialisation: string;
  credentialsPlaceholder: string;
  image: string;
  imageAlt: string;
  isDemo: true;
}

export interface MembershipPlan {
  id: string;
  tier: string;
  duration: string;
  price: string;
  originalPrice?: string;
  badge?: string;
  billingNote: string;
  benefits: string[];
  featured?: boolean;
}

export interface PersonalTrainingPlan {
  id: string;
  sessions: string;
  price: string;
  period: string;
  description: string;
}

export interface SpecialPackage {
  id: string;
  badge: string;
  title: string;
  duration: string;
  price: string;
  description: string;
  highlights: string[];
}

export const BUSINESS_INFO = {
  name: "GUHA FITNESS",
  city: "BENGALURU",
  areaSqFt: "7,700 SQ. FT.",
  warehouseHeadline: "Biggest Warehouse Gym in Kanakapura Main Road",
  tagline: "Your Goal. Our Guidance. Your Transformation.",
  quote:
    "Don’t just join a gym. Join a place where you train, transform and become stronger.",
  addressLines: [
    "#58/59, VISL Layout,",
    "Talaghattapura, Kanakapura Main Road,",
    "Bengaluru, Karnataka 560109",
  ],
  fullAddress:
    "#58/59, VISL Layout, Talaghattapura, Kanakapura Main Road, Bengaluru, Karnataka 560109",
  googleMapsSearchUrl:
    "https://www.google.com/maps/place/Guha+fitness/@12.8676599,77.5319246,192m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bae41f5f3cee1c1:0x4f3c842a543f6200!8m2!3d12.8676586!4d77.5325683!16s%2Fg%2F11xw6s0qxj?entry=ttu",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=12.8676586,77.5325683+(Guha+fitness)&hl=en&z=18&output=embed",
  phoneDisplay: "+91 77605 33112",
  phoneRaw: "7760533112",
  phoneHref: "tel:+917760533112",
  whatsappUrl:
    "https://wa.me/917760533112?text=Hi%20GUHA%20FITNESS%2C%20I%20would%20like%20to%20enquire%20about%20memberships%20and%20visiting%20the%20gym.",
  instagramHandle: "Guhafitness_Thalagattapura",
  instagramUrl: "https://www.instagram.com/guhafitness_thalagattapura/",
  timings: {
    monSatLabel: "Monday – Saturday",
    monSatHours: "5:30 AM – 10:00 PM",
    sundayLabel: "Sunday",
    sundayHours: "7:00 AM – 11:00 AM",
    summary: "Mon–Sat: 5:30 AM – 10:00 PM · Sun: 7:00 AM – 11:00 AM",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "gallery", label: "GALLERY", href: "#gallery" },
  { id: "about", label: "About", href: "#about" },
  { id: "programs", label: "Programs", href: "#programs" },
  { id: "trainers", label: "Trainers", href: "#trainers" },
  { id: "memberships", label: "Memberships", href: "#memberships" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const ABOUT_STATS: StatItem[] = [
  {
    id: "area",
    targetNumber: 7700,
    suffix: "",
    label: "Sq. Ft. Warehouse Floor",
    sublabel: "Biggest on Kanakapura Main Rd",
  },
  {
    id: "transformations",
    targetNumber: 50,
    suffix: "+",
    label: "Goal Transformations",
    sublabel: "Achieved in just 6 months",
  },
  {
    id: "disciplines",
    targetNumber: 5,
    suffix: "+",
    label: "Specialized Disciplines",
    sublabel: "Hyrox, CrossFit, S&C, HIIT & PT",
  },
  {
    id: "equipment",
    targetNumber: 100,
    suffix: "%",
    label: "Imported Equipments",
    sublabel: "Every major muscle group",
  },
];

export const GYM_ADVANTAGES: GymPillar[] = [
  {
    id: "imported-equipment",
    title: "Imported Premium Equipments",
    description:
      "Dedicated imported equipment for every major muscle group across our 7,700 sq. ft. warehouse floor.",
  },
  {
    id: "real-results",
    title: "Train for Real Results",
    description:
      "Structured workouts designed for strength, fitness, fat loss and muscle building.",
  },
  {
    id: "expert-trainer-support",
    title: "Expert Trainer Support",
    description:
      "Get guidance on proper exercise technique, workout progression and consistency.",
  },
  {
    id: "personalized-training",
    title: "Personalized Training",
    description:
      "Personal and Transformation Training options for members who want faster, focused results.",
  },
];

export const GYM_PILLARS: GymPillar[] = [
  {
    id: "community",
    title: "Community & Motivation",
    description:
      "Train alongside people who are working toward similar fitness goals.",
  },
  {
    id: "track-progress",
    title: "Track Your Progress",
    description:
      "Focus on measurable improvements in strength, endurance, body composition and overall fitness.",
  },
  {
    id: "programs-every-goal",
    title: "Programs for Every Goal",
    description:
      "Whether your goal is weight loss, muscle gain, strength, fitness or body transformation, we have a training approach for you.",
  },
  {
    id: "invest-health",
    title: "Invest in Your Health",
    description:
      "Your membership isn't just an expense—it's an investment in your health, confidence and quality of life.",
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "hyrox-training",
    index: "01",
    title: "Hyrox Training",
    tagline: "Hybrid Endurance & Race Conditioning",
    description:
      "Engineered for hybrid athletes combining functional sled pushes, pulls, rowing, ski ergs, and sustained running capacity in a true warehouse setting.",
    focusAreas: ["Sled & Turf Work", "Engine Endurance", "Race-Pace Transitions"],
    image: "/images/program-functional.webp",
    imageAlt: "Athlete driving a weighted prowler sled across a dark indoor athletic turf lane",
  },
  {
    id: "strength-conditioning",
    index: "02",
    title: "Strength & Conditioning",
    tagline: "Raw Force & Barbell Mastery",
    description:
      "Structured workouts built around imported premium equipment, calibrated plates, and progressive overload for measurable power and total-body strength.",
    focusAreas: ["Squat, Bench & Deadlift", "Progressive Overload", "Force Production"],
    image: "/images/program-strength.webp",
    imageAlt: "Athlete preparing to lift a chalked Olympic barbell in dramatic gym lighting",
  },
  {
    id: "crossfit",
    index: "03",
    title: "Cross Fit",
    tagline: "High-Output Functional Power",
    description:
      "Dynamic, coach-led sessions blending Olympic lifts, gymnastic strength, and metabolic conditioning in an energetic, community-driven environment.",
    focusAreas: ["Olympic Lifting", "Functional Capacity", "Community WODs"],
    image: "/images/program-general.webp",
    imageAlt: "Balanced modern gym workout in a bright-accented minimalist dark training space",
  },
  {
    id: "hiit-functional",
    index: "04",
    title: "HIIT & Functional Training",
    tagline: "Metabolic Burn & Athletic Mobility",
    description:
      "High-intensity interval circuits, battle ropes, kettlebell ballistics, and multi-planar movement designed for rapid fat loss, stamina, and resilience.",
    focusAreas: ["Metabolic Intervals", "Kettlebell & Core", "Fat Loss & Stamina"],
    image: "/images/program-weightloss.webp",
    imageAlt: "Dynamic battle ropes metabolic conditioning workout inside a dark athletic studio",
  },
  {
    id: "personal-transformation",
    index: "05",
    title: "Personal & Transformation Training",
    tagline: "Customized Workout & Diet Plans",
    description:
      "Dedicated 1-on-1 coaching with customized workout and diet plans, technique guidance, and progress tracking for members seeking faster, focused results.",
    focusAreas: ["Customized Workout Plan", "Tailored Diet Plan", "1-on-1 Accountability"],
    image: "/images/program-personal.webp",
    imageAlt: "Coach guiding an athlete through precision lifting posture on the training floor",
  },
  {
    id: "muscle-building",
    index: "06",
    title: "Muscle Building & Hypertrophy",
    tagline: "Dedicated Equipment for Every Muscle Group",
    description:
      "Precision hypertrophy splits utilizing imported biomechanical machines, free weights, and dumbbells targeting every major muscle group.",
    focusAreas: ["Imported Machines", "Hypertrophy Splits", "Body Recomposition"],
    image: "/images/program-muscle.webp",
    imageAlt: "Focused dumbbell hypertrophy curl under crisp overhead architectural lighting",
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: "interior",
    index: "01",
    label: "Gym Interior",
    zone: "7,700 Sq. Ft. Warehouse Floor",
    caption: "Spacious warehouse training floor at Talaghattapura, Kanakapura Main Road.",
    image: "/images/gallery-interior.webp",
    imageAlt: "Minimalist dark concrete and brushed steel luxury gym interior with linear lighting",
  },
  {
    id: "strength",
    index: "02",
    label: "Strength Equipment",
    zone: "Imported Premium Equipments",
    caption: "Dedicated imported equipment for every major muscle group.",
    image: "/images/gallery-strength.webp",
    imageAlt: "Row of matte black Olympic barbells and precision steel dumbbells in moody lighting",
  },
  {
    id: "cardio",
    index: "03",
    label: "Cardio Section",
    zone: "Engine & Endurance Zone",
    caption: "Conditioning zone built for Hyrox, HIIT, and cardiovascular endurance.",
    image: "/images/gallery-cardio.webp",
    imageAlt: "Sleek dark endurance zone featuring curved sprint treadmills and rowing machines",
  },
  {
    id: "sessions",
    index: "04",
    label: "Workout Sessions",
    zone: "High-Energy Floor",
    caption: "Dynamic strength, CrossFit, and conditioning sessions in motion.",
    image: "/images/gallery-sessions.webp",
    imageAlt: "Athletes executing high-intensity barbell and kettlebell training in dramatic spotlighting",
  },
  {
    id: "pt",
    index: "05",
    label: "Personal Training",
    zone: "Dedicated Coaching Zone",
    caption: "Focused 1-on-1 coaching, technique guidance, and transformation sessions.",
    image: "/images/gallery-pt.webp",
    imageAlt: "Private turf coaching bay with kettlebells and bespoke coaching area",
  },
];

export const DEMO_TRAINERS: TrainerDemo[] = [
  {
    id: "trainer-demo-1",
    name: "Coach Demo 01",
    role: "Demo Profile — Replace with Trainer Name",
    specialisation: "Strength & Barbell Conditioning (Demo)",
    credentialsPlaceholder: "Qualifications & Experience Placeholder",
    image: "/images/trainer-1.webp",
    imageAlt: "Demo portrait of a strength and conditioning coach in black athletic wear",
    isDemo: true,
  },
  {
    id: "trainer-demo-2",
    name: "Coach Demo 02",
    role: "Demo Profile — Replace with Trainer Name",
    specialisation: "Functional Performance & Weight Loss (Demo)",
    credentialsPlaceholder: "Qualifications & Experience Placeholder",
    image: "/images/trainer-2.webp",
    imageAlt: "Demo portrait of a female functional fitness coach in dark studio lighting",
    isDemo: true,
  },
  {
    id: "trainer-demo-3",
    name: "Coach Demo 03",
    role: "Demo Profile — Replace with Trainer Name",
    specialisation: "Hypertrophy & Personal Coaching (Demo)",
    credentialsPlaceholder: "Qualifications & Experience Placeholder",
    image: "/images/trainer-3.webp",
    imageAlt: "Demo portrait of a bodybuilding and hypertrophy coach in dark minimal studio",
    isDemo: true,
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "monthly",
    tier: "1 Month",
    duration: "Monthly Access",
    price: "₹2,999/-",
    billingNote: "Flexible month-to-month membership",
    benefits: [
      "Full 7,700 sq. ft. warehouse floor access",
      "Imported equipment for every muscle group",
      "Expert floor trainer technique guidance",
      "No long-term commitment required",
    ],
  },
  {
    id: "quarterly",
    tier: "3 Months",
    duration: "Quarterly Access",
    price: "₹6,999/-",
    billingNote: "90-day structured progression cycle",
    benefits: [
      "All Monthly floor & facility privileges",
      "Structured strength & fat loss progression",
      "Hyrox, CrossFit & HIIT floor access",
      "Measurable body composition check-ins",
    ],
  },
  {
    id: "half-yearly",
    tier: "6 Months",
    duration: "Half-Yearly Access",
    price: "₹8,999/-",
    billingNote: "Sustained transformation commitment",
    benefits: [
      "All Quarterly benefits included",
      "Bi-monthly strength & endurance reviews",
      "Custom workout progression adjustments",
      "Train with a driven fitness community",
    ],
  },
  {
    id: "annual",
    tier: "12 Months",
    duration: "Annual Access",
    price: "₹10,999/-",
    originalPrice: "₹13,999/-",
    badge: "20% OFF · First 100",
    billingNote: "20% discount for first 100 members till Jan 15th, 2027",
    featured: true,
    benefits: [
      "Unrestricted year-round warehouse access",
      "All imported strength, cardio & turf zones",
      "Quarterly progress & fitness assessments",
      "Best value annual rate locked till Jan 15, 2027",
    ],
  },
];

export const PERSONAL_TRAINING_PLANS: PersonalTrainingPlan[] = [
  {
    id: "pt-3",
    sessions: "Weekly 3 Sessions",
    price: "₹9,999/-",
    period: "Starts from / month",
    description:
      "Ideal for building consistent technique, strength foundations, and structured weekly progression.",
  },
  {
    id: "pt-4",
    sessions: "Weekly 4 Sessions",
    price: "₹11,999/-",
    period: "Starts from / month",
    description:
      "Balanced high-frequency coaching for accelerated fat loss, hypertrophy, and conditioning.",
  },
  {
    id: "pt-5",
    sessions: "Weekly 5 Sessions",
    price: "₹14,999/-",
    period: "Starts from / month",
    description:
      "Maximum 1-on-1 accountability with intensive form calibration, progression, and lifestyle coaching.",
  },
];

export const SPECIAL_PACKAGES: SpecialPackage[] = [
  {
    id: "transformation",
    badge: "Total Body Recomposition",
    title: "Transformation Package",
    duration: "3 Months",
    price: "₹44,999/-",
    description:
      "Complete 3-month guided transformation with customized workout & diet plans for members who want faster, focused results.",
    highlights: [
      "Customized Workout Plan",
      "Customized Diet Plan",
      "Dedicated Personal Coaching",
      "Measurable Body Composition Tracking",
    ],
  },
  {
    id: "day-pass",
    badge: "Drop-In Trial",
    title: "Day Pass",
    duration: "Single Day Access",
    price: "₹449/-",
    description:
      "Experience the biggest warehouse gym in Kanakapura Main Road and test our imported equipment firsthand.",
    highlights: [
      "Full 7,700 sq. ft. Warehouse Access",
      "Strength, Cardio & Functional Zones",
      "Imported Premium Equipments",
      "Convenient Mon–Sun Timings",
    ],
  },
];
