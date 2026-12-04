/**
 * Centralized Gallery Media Configuration for GUHA'S ZONE.
 *
 * Active folder structure inside `public/`:
 *   public/images/gallery/
 *     ├── gym/         (Gym exteriors, interiors, equipment and facilities)
 *     └── thumbnails/  (WebP poster thumbnails for gallery videos)
 *
 *   public/videos/gallery/
 *     └── *.mp4        (All gallery videos — gym tours and workout reels)
 *
 * Supported formats:
 *   - Images: .webp, .avif, .jpg, .jpeg, .png
 *   - Videos: .mp4
 */

export const SUPPORTED_IMAGE_EXTENSIONS = [
  ".webp",
  ".avif",
  ".jpg",
  ".jpeg",
  ".png",
] as const;

export const SUPPORTED_VIDEO_EXTENSIONS = [".mp4"] as const;

export type GalleryCategory = "gym" | "workouts";

export type GalleryFilterCategory = "all" | GalleryCategory;

export type GalleryMediaType = "image" | "video";

export interface GalleryCategoryMeta {
  id: GalleryFilterCategory;
  label: string;
  description: string;
  imageFolder?: string;
  videoFolder?: string;
}

export interface GalleryMediaItem {
  /** Unique identifier for React keys and lightbox navigation */
  id: string;
  /** Display title shown on the gallery card and lightbox */
  title: string;
  /** Gallery category used for filtering */
  category: GalleryCategory;
  /** Media type: "image" or "video" */
  mediaType: GalleryMediaType;
  /** Public path starting with "/" (e.g. "/images/gallery/gym/photo.avif") */
  src: string;
  /** Original aspect ratio label (e.g. "3:4", "9:16", "16:9", "1:1") */
  aspectRatio: string;
  /** Accessible description for screen readers (defaults to title if omitted) */
  alt?: string;
  /** Short description displayed below the title on cards and lightbox */
  description?: string;
  /** Optional legacy caption alias */
  caption?: string;
  /** Formatted video duration (e.g. "0:18") */
  duration?: string;
  /**
   * Poster thumbnail path for videos (e.g. "/images/gallery/thumbnails/...webp").
   * Used for lazy gallery previews before video playback.
   */
  poster?: string;
  /**
   * Intrinsic pixel width and height for layout stability before load.
   * Aspect ratios are always preserved automatically.
   */
  width?: number;
  height?: number;
}

export const GALLERY_FOLDERS = {
  images: {
    gym: "/images/gallery/gym",
    thumbnails: "/images/gallery/thumbnails",
  },
  videos: {
    gallery: "/videos/gallery",
  },
} as const;

export const GALLERY_CATEGORIES: GalleryCategoryMeta[] = [
  {
    id: "all",
    label: "All",
    description: "Complete GUHA'S ZONE visual feed.",
  },
  {
    id: "gym",
    label: "Gym",
    description: "GUHA FITNESS exterior, interiors, equipment, and facilities.",
    imageFolder: GALLERY_FOLDERS.images.gym,
    videoFolder: GALLERY_FOLDERS.videos.gallery,
  },
  {
    id: "workouts",
    label: "Workouts",
    description: "Workout sessions, coached sets, and exercise demonstrations.",
    videoFolder: GALLERY_FOLDERS.videos.gallery,
  },
];

/**
 * Helper to build a normalized public image path inside `public/images/gallery/<folder>/`.
 */
export function galleryImagePath(
  filename: string,
  folder: keyof typeof GALLERY_FOLDERS.images = "gym"
): string {
  const cleanName = filename.replace(/^\/+/, "");
  return `${GALLERY_FOLDERS.images[folder]}/${cleanName}`;
}

/**
 * Helper to build a normalized public video path inside `public/videos/gallery/`.
 */
export function galleryVideoPath(filename: string): string {
  const cleanName = filename.replace(/^\/+/, "");
  return `${GALLERY_FOLDERS.videos.gallery}/${cleanName}`;
}

/**
 * Checks whether a path ends with a supported image extension (.webp, .avif, .jpg, .jpeg, .png).
 */
export function isSupportedImagePath(src: string): boolean {
  const normalized = src.split("?")[0].toLowerCase();
  return SUPPORTED_IMAGE_EXTENSIONS.some((ext) => normalized.endsWith(ext));
}

/**
 * Checks whether a path ends with a supported video extension (.mp4).
 */
export function isSupportedVideoPath(src: string): boolean {
  const normalized = src.split("?")[0].toLowerCase();
  return SUPPORTED_VIDEO_EXTENSIONS.some((ext) => normalized.endsWith(ext));
}

/**
 * Returns the human-readable category label for a given category key.
 */
export function getGalleryCategoryLabel(category: GalleryCategory): string {
  const match = GALLERY_CATEGORIES.find((c) => c.id === category);
  return match ? match.label : category;
}

/**
 * Filters registered gallery media items by category.
 */
export function filterGalleryMedia(
  items: GalleryMediaItem[],
  category: GalleryFilterCategory
): GalleryMediaItem[] {
  if (category === "all") return items;
  return items.filter((item) => item.category === category);
}

/**
 * REGISTERED GALLERY MEDIA
 * ------------------------
 * Add new images and MP4 videos here after placing the files into:
 *   - `public/images/gallery/gym/<filename>`
 *   - `public/videos/gallery/<filename>`
 */
export const GALLERY_MEDIA: GalleryMediaItem[] = [
  {
    id: "guha-gym-exterior-facade",
    title: "Guha Fitness Exterior",
    category: "gym",
    mediaType: "image",
    src: galleryImagePath("guha-fitness-exterior-facade.avif"),
    aspectRatio: "3:4",
    width: 1440,
    height: 1920,
    alt: "Exterior facade of GUHA FITNESS featuring yellow English and Kannada signage and rooftop GYM sign",
    caption: "GUHA FITNESS building exterior with illuminated yellow signage.",
  },
  {
    id: "guha-gym-reception-lounge",
    title: "Reception & Lounge",
    category: "gym",
    mediaType: "image",
    src: galleryImagePath("guha-fitness-reception-lounge.avif"),
    aspectRatio: "3:4",
    width: 1440,
    height: 1920,
    alt: "GUHA FITNESS reception lounge with grey seating, front desk, yellow mesh partitions, and main training floor view",
    caption: "Welcome lounge and check-in desk opening onto the training floor.",
  },
  {
    id: "guha-gym-functional-floor",
    title: "Functional Training Floor",
    category: "gym",
    mediaType: "image",
    src: galleryImagePath("guha-fitness-functional-floor.avif"),
    aspectRatio: "3:4",
    width: 1440,
    height: 1920,
    alt: "Open black-matted functional conditioning floor with kettlebells, medicine balls, step platforms, and yellow-framed mirrors",
    caption: "Kettlebells, slam balls, agility lanes, and conditioning zone.",
  },
  {
    id: "guha-gym-strength-zone",
    title: "Strength & Cable Zone",
    category: "gym",
    mediaType: "image",
    src: galleryImagePath("guha-fitness-strength-zone.avif"),
    aspectRatio: "3:4",
    width: 1440,
    height: 1920,
    alt: "Strength training floor with Aerofit cable stations, leg press machine, lifting platform, and resistance bands",
    caption: "Cable crossovers, leg press, lifting platform, and strength machines.",
  },
  {
    id: "guha-gym-cardio-deck",
    title: "Mezzanine Cardio Deck",
    category: "gym",
    mediaType: "image",
    src: galleryImagePath("guha-fitness-cardio-deck.avif"),
    aspectRatio: "3:4",
    width: 1440,
    height: 1920,
    alt: "Elevated mezzanine cardio deck lined with Aerofit AF-105 treadmills, cross-trainers, and stationary cycles",
    caption: "Dedicated upper-level cardio row overlooking the main floor.",
  },
  {
    id: "guha-gym-agility-main-floor",
    title: "Agility & Main Training Floor",
    category: "gym",
    mediaType: "image",
    src: galleryImagePath("guha-fitness-agility-main-floor.avif"),
    aspectRatio: "3:4",
    width: 1440,
    height: 1920,
    alt: "Wide view of the GUHA FITNESS main floor with agility ladder, cones, hurdles, squat rack, and mezzanine deck",
    caption: "Open turf-matted floor for speed, agility, and compound strength.",
  },
  {
    id: "guha-gym-free-weights-zone",
    title: "Free Weights & Benches",
    category: "gym",
    mediaType: "image",
    src: galleryImagePath("guha-fitness-free-weights-zone.avif"),
    aspectRatio: "3:4",
    width: 1440,
    height: 1920,
    alt: "Free weights bay featuring Olympic bench stations, plate-loaded benches, dumbbell racks, and yellow-framed mirrors",
    caption: "Barbell bench stations, dumbbell racks, and full-wall mirrors.",
  },
  {
    id: "guha-gym-barbell-bench-bay",
    title: "Barbell & Mirror Bay",
    category: "gym",
    mediaType: "image",
    src: galleryImagePath("guha-fitness-barbell-bench-bay.avif"),
    aspectRatio: "3:4",
    width: 1440,
    height: 1920,
    alt: "Vertical Olympic barbell holder, adjustable benches, and mirrored hypertrophy bay at GUHA FITNESS",
    caption: "Dedicated hypertrophy bay with Olympic barbells and benches.",
  },
  {
    id: "guha-gym-erg-endurance-zone",
    title: "Rowers, Ski Ergs & Sprint Mill",
    category: "gym",
    mediaType: "image",
    src: galleryImagePath("guha-fitness-erg-endurance-zone.avif"),
    aspectRatio: "3:4",
    width: 1440,
    height: 1920,
    alt: "Conditioning corner with Aerofit air rowers, ski ergs, and curved non-motorized sprint treadmill",
    caption: "Air rowers, ski ergs, and curved sprint treadmill for conditioning.",
  },
  {
    id: "guha-gym-sled-turf-track",
    title: "Sled & Turf Track",
    category: "gym",
    mediaType: "image",
    src: galleryImagePath("guha-fitness-sled-turf-track.avif"),
    aspectRatio: "3:4",
    width: 1440,
    height: 1920,
    alt: "Red indoor turf lane on the mezzanine equipped with a weighted prowler sled and pull rope",
    caption: "Indoor sprint and prowler sled turf track on the upper deck.",
  },
  {
    id: "guha-gym-spin-airbike-zone",
    title: "Spin & Air Bike Zone",
    category: "gym",
    mediaType: "image",
    src: galleryImagePath("guha-fitness-spin-airbike-zone.avif"),
    aspectRatio: "3:4",
    width: 1440,
    height: 1920,
    alt: "Mezzanine endurance row featuring an elliptical trainer, air bike, and stationary spin bikes",
    caption: "High-output air bike, elliptical, and spin cycle lineup.",
  },
  {
    id: "guha-gym-lockers-amenities",
    title: "Member Lockers & Amenities",
    category: "gym",
    mediaType: "image",
    src: galleryImagePath("guha-fitness-lockers-amenities.avif"),
    aspectRatio: "3:4",
    width: 1440,
    height: 1920,
    alt: "Modular dark grey member storage lockers beside turf flooring and changing room doors",
    caption: "Secure member storage lockers and changing room facilities.",
  },
  {
    id: "guha-gym-facility-tour-video",
    title: "Guha Fitness Facility Tour",
    category: "gym",
    mediaType: "video",
    src: galleryVideoPath("guha-fitness-facility-tour.mp4"),
    poster: `${GALLERY_FOLDERS.images.thumbnails}/guha-fitness-facility-tour-poster.webp`,
    aspectRatio: "9:16",
    duration: "0:18",
    width: 1080,
    height: 1920,
    alt: "Vertical walkthrough tour of GUHA FITNESS showcasing Aerofit strength machines, yellow-lit dumbbell racks, and cardio equipment",
    description:
      "Walkthrough tour of the training floor, Aerofit dumbbell racks, strength machines, and cardio deck.",
  },
  {
    id: "guha-gym-equipment-showcase-video",
    title: "Floor & Equipment Showcase",
    category: "gym",
    mediaType: "video",
    src: galleryVideoPath("guha-fitness-equipment-showcase.mp4"),
    poster: `${GALLERY_FOLDERS.images.thumbnails}/guha-fitness-equipment-showcase-poster.webp`,
    aspectRatio: "16:9",
    duration: "0:33",
    width: 1920,
    height: 1080,
    alt: "Widescreen equipment showcase of GUHA FITNESS featuring the main floor, mezzanine cardio deck, Aerofit dumbbell racks, and lifting platform",
    description:
      "Widescreen showcase of the main training floor, mezzanine cardio deck, plate-loaded strength bays, and lifting platform.",
  },
  {
    id: "guha-gym-training-zones-reel-video",
    title: "Training Zones Reel",
    category: "gym",
    mediaType: "video",
    src: galleryVideoPath("guha-fitness-training-zones-reel.mp4"),
    poster: `${GALLERY_FOLDERS.images.thumbnails}/guha-fitness-training-zones-reel-poster.webp`,
    aspectRatio: "9:16",
    duration: "0:18",
    width: 1080,
    height: 1920,
    alt: "Vertical montage tour of GUHA FITNESS highlighting the agility floor, power rack, Aerofit dumbbells, spin bikes, and strength machines",
    description:
      "Fast-paced tour across the agility floor, squat rack, dumbbell wall, spin bikes, and cable zone.",
  },
  {
    id: "guha-workouts-training-session-video",
    title: "Workout Today — Strength Session",
    category: "workouts",
    mediaType: "video",
    src: galleryVideoPath("guha-fitness-workout-session.mp4"),
    poster: `${GALLERY_FOLDERS.images.thumbnails}/guha-fitness-workout-session-poster.webp`,
    aspectRatio: "9:16",
    duration: "0:30",
    width: 1080,
    height: 1920,
    alt: "GUHA FITNESS workout session featuring leg press, mobility warm-ups, spotted barbell bench press, pec-deck flyes, and barbell lunges",
    description:
      "Member strength session covering leg press, bench press, pec-deck flyes, cable pushdowns, and barbell lunges.",
  },
  {
    id: "guha-workouts-martial-arts-video",
    title: "Combat Sports & Martial Arts",
    category: "workouts",
    mediaType: "video",
    src: galleryVideoPath("guha-fitness-martial-arts-training.mp4"),
    poster: `${GALLERY_FOLDERS.images.thumbnails}/guha-fitness-martial-arts-training-poster.webp`,
    aspectRatio: "9:16",
    duration: "1:03",
    width: 1080,
    height: 1920,
    alt: "GUHA FITNESS Combat Sports and Martial Arts session showing rope climbs, agility jumps, pad drills, kicking practice, and sparring",
    description:
      "Combat sports and martial arts training — rope climbs, agility jumps, pad work, kicking drills, and coached sparring.",
  },
];

/** All registered gym photographs consumed by the paginated image grid. */
export const GALLERY_IMAGES: GalleryMediaItem[] = GALLERY_MEDIA.filter(
  (item) => item.mediaType === "image"
);

/** All registered gallery videos consumed by the interactive video carousel. */
export const GALLERY_VIDEOS: GalleryMediaItem[] = GALLERY_MEDIA.filter(
  (item) => item.mediaType === "video"
);
