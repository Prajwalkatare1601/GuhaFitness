export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface StatPlaceholder {
  id: string;
  targetNumber: number;
  suffix: string;
  label: string;
  placeholderNote: string;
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
  pricePlaceholder: string;
  billingNote: string;
  benefits: string[];
  featured?: boolean;
}

export const BUSINESS_INFO = {
  name: "GUHA FITNESS",
  city: "BENGALURU",
  addressLines: [
    "Lake, 58/59, VISL Layout,",
    "Talaghattapura,",
    "Bengaluru, Karnataka 560109, India.",
  ],
  fullAddress:
    "Lake, 58/59, VISL Layout, Talaghattapura, Bengaluru, Karnataka 560109, India",
  googleMapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Lake+58+59+VISL+Layout+Talaghattapura+Bengaluru+Karnataka+560109+India",
  phonePlaceholder: "+91 [Phone Number Placeholder]",
  whatsappPlaceholderUrl:
    "https://wa.me/910000000000?text=Hi%20GUHA%20FITNESS%2C%20I%20would%20like%20to%20enquire%20about%20memberships%20and%20visiting%20the%20gym.",
  hoursPlaceholder: "[Opening Hours Placeholder — Confirm Daily Timings]",
  emailPlaceholder: "[contact@guhafitness-placeholder.in]",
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

export const ABOUT_PLACEHOLDER_STATS: StatPlaceholder[] = [
  {
    id: "years",
    targetNumber: 10,
    suffix: "+",
    label: "Years of Experience",
    placeholderNote: "Placeholder metric — verify",
  },
  {
    id: "members",
    targetNumber: 500,
    suffix: "+",
    label: "Active Members",
    placeholderNote: "Placeholder metric — verify",
  },
  {
    id: "programs",
    targetNumber: 6,
    suffix: "",
    label: "Training Programs",
    placeholderNote: "Core disciplines offered",
  },
  {
    id: "trainers",
    targetNumber: 12,
    suffix: "+",
    label: "Professional Trainers",
    placeholderNote: "Placeholder metric — verify",
  },
];

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "strength-training",
    index: "01",
    title: "Strength Training",
    tagline: "Raw Force & Barbell Mastery",
    description:
      "Progressive compound lifting built around calibrated plates, competition racks, and disciplined technique coaching for measurable power.",
    focusAreas: ["Squat, Bench & Deadlift", "Progressive Overload", "Force Production"],
    image: "/images/program-strength.webp",
    imageAlt: "Athlete preparing to lift a chalked Olympic barbell in dramatic gym lighting",
  },
  {
    id: "weight-loss",
    index: "02",
    title: "Weight Loss",
    tagline: "Metabolic Conditioning & Burn",
    description:
      "High-output energy systems training engineered to elevate metabolic rate, improve cardiovascular endurance, and drive sustainable body recomposition.",
    focusAreas: ["Metabolic Intervals", "Conditioning Circuits", "Energy Expenditure"],
    image: "/images/program-weightloss.webp",
    imageAlt: "Dynamic battle ropes metabolic conditioning workout inside a dark athletic studio",
  },
  {
    id: "muscle-building",
    index: "03",
    title: "Muscle Building",
    tagline: "Structured Hypertrophy Architecture",
    description:
      "Precision mechanical-tension programming combining free weights, dumbbells, and biomechanical resistance profiles for balanced physique development.",
    focusAreas: ["Hypertrophy Splits", "Time Under Tension", "Symmetry & Volume"],
    image: "/images/program-muscle.webp",
    imageAlt: "Focused dumbbell hypertrophy curl under crisp overhead architectural lighting",
  },
  {
    id: "personal-training",
    index: "04",
    title: "Personal Training",
    tagline: "1-on-1 Guided Performance",
    description:
      "Dedicated private coaching tailored to your movement mechanics, lifestyle rhythm, and performance milestones with real-time form calibration.",
    focusAreas: ["Custom Periodisation", "Movement Screening", "Accountability"],
    image: "/images/program-personal.webp",
    imageAlt: "Coach guiding an athlete through precision lifting posture on the training floor",
  },
  {
    id: "functional-training",
    index: "05",
    title: "Functional Training",
    tagline: "Athletic Movement & Turf Power",
    description:
      "Multi-planar strength, sled drives, kettlebell ballistics, and core stability designed to make your body resilient inside and outside the gym.",
    focusAreas: ["Sled & Kettlebell Work", "Mobility & Core", "Athletic Conditioning"],
    image: "/images/program-functional.webp",
    imageAlt: "Athlete driving a weighted prowler sled across a dark indoor athletic turf lane",
  },
  {
    id: "general-fitness",
    index: "06",
    title: "General Fitness",
    tagline: "Daily Vitality & Longevity",
    description:
      "Welcoming, sustainable training routines balancing strength, stamina, posture, and recovery for every fitness starting point in Bengaluru.",
    focusAreas: ["Foundational Strength", "Stamina & Posture", "Consistent Habits"],
    image: "/images/program-general.webp",
    imageAlt: "Balanced modern gym workout in a bright-accented minimalist dark training space",
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: "interior",
    index: "01",
    label: "Gym Interior",
    zone: "Architectural Training Floor",
    caption: "Placeholder photography — replace with actual GUHA FITNESS Talaghattapura interior shots.",
    image: "/images/gallery-interior.webp",
    imageAlt: "Minimalist dark concrete and brushed steel luxury gym interior with linear lighting",
  },
  {
    id: "strength",
    index: "02",
    label: "Strength Equipment",
    zone: "Free Weights & Power Racks",
    caption: "Placeholder photography — calibrated racks, competition bars, and knurled iron.",
    image: "/images/gallery-strength.webp",
    imageAlt: "Row of matte black Olympic barbells and precision steel dumbbells in moody lighting",
  },
  {
    id: "cardio",
    index: "03",
    label: "Cardio Section",
    zone: "Engine & Endurance Zone",
    caption: "Placeholder photography — curved treadmills, rowers, and air bikes.",
    image: "/images/gallery-cardio.webp",
    imageAlt: "Sleek dark endurance zone featuring curved sprint treadmills and rowing machines",
  },
  {
    id: "sessions",
    index: "04",
    label: "Workout Sessions",
    zone: "High-Energy Floor",
    caption: "Placeholder photography — dynamic strength and conditioning sessions in motion.",
    image: "/images/gallery-sessions.webp",
    imageAlt: "Athletes executing high-intensity barbell and kettlebell training in dramatic spotlighting",
  },
  {
    id: "pt",
    index: "05",
    label: "Personal Training",
    zone: "Dedicated Coaching Zone",
    caption: "Placeholder photography — focused 1-on-1 coaching and movement assessment bay.",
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
    tier: "Monthly",
    duration: "1 Month Access",
    pricePlaceholder: "₹ [Price Placeholder]",
    billingNote: "Flexible month-to-month plan — confirm rate at desk",
    benefits: [
      "Full access to strength, cardio & turf zones",
      "Locker room & shower amenities",
      "Initial gym floor orientation",
      "No long-term lock-in commitment",
    ],
  },
  {
    id: "quarterly",
    tier: "Quarterly",
    duration: "3 Months Access",
    pricePlaceholder: "₹ [Price Placeholder]",
    billingNote: "90-day structured progression cycle — confirm rate",
    benefits: [
      "All Monthly floor & facility privileges",
      "Baseline movement & body composition check",
      "Structured 12-week workout framework",
      "Priority floor support during peak hours",
    ],
  },
  {
    id: "half-yearly",
    tier: "Half-Yearly",
    duration: "6 Months Access",
    pricePlaceholder: "₹ [Price Placeholder]",
    billingNote: "Sustained transformation commitment — confirm rate",
    benefits: [
      "All Quarterly benefits included",
      "Bi-monthly progress reassessment check-ins",
      "Custom training program adjustments",
      "Member-only workshop invitations",
    ],
  },
  {
    id: "annual",
    tier: "Annual",
    duration: "12 Months Access",
    pricePlaceholder: "₹ [Price Placeholder]",
    billingNote: "Full-year commitment tier — confirm best value rate",
    featured: true,
    benefits: [
      "Unrestricted year-round facility access",
      "Quarterly strength & conditioning reviews",
      "Priority scheduling for Personal Training add-ons",
      "Complimentary guest pass allowance (confirm policy)",
    ],
  },
];
