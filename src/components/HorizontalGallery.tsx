"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type TouchEvent as ReactTouchEvent,
} from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  X,
} from "lucide-react";
import { GALLERY_IMAGES, GALLERY_VIDEOS } from "@/lib/gallery-config";

gsap.registerPlugin(ScrollTrigger);

const IMAGES_PER_PAGE = 6;

function parseAspectRatio(aspectRatio?: string): { width: number; height: number } {
  if (!aspectRatio) return { width: 16, height: 9 };
  const parts = aspectRatio.split(":").map(Number);
  if (parts.length === 2 && parts[0] > 0 && parts[1] > 0) {
    return { width: parts[0], height: parts[1] };
  }
  return { width: 16, height: 9 };
}

export default function HorizontalGallery() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageGridRef = useRef<HTMLDivElement | null>(null);
  const lightboxDialogRef = useRef<HTMLDialogElement | null>(null);
  const carouselSectionRef = useRef<HTMLDivElement | null>(null);
  const carouselVideoRef = useRef<HTMLVideoElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; inControls: boolean } | null>(
    null
  );

  // Image pagination state (preserved across lightbox open/close)
  const [imagePage, setImagePage] = useState(0);
  const [lightboxImageIndex, setLightboxImageIndex] = useState<number | null>(
    null
  );

  // Interactive video carousel state
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [carouselInView, setCarouselInView] = useState(false);

  const totalImagePages = Math.max(
    1,
    Math.ceil(GALLERY_IMAGES.length / IMAGES_PER_PAGE)
  );

  const safeImagePage = Math.min(imagePage, totalImagePages - 1);

  const paginatedImages = useMemo(() => {
    const start = safeImagePage * IMAGES_PER_PAGE;
    return GALLERY_IMAGES.slice(start, start + IMAGES_PER_PAGE);
  }, [safeImagePage]);

  const hasPrevPage = safeImagePage > 0;
  const hasNextPage = safeImagePage < totalImagePages - 1;

  const selectedLightboxImage =
    lightboxImageIndex !== null
      ? GALLERY_IMAGES[lightboxImageIndex] ?? null
      : null;

  const totalVideos = GALLERY_VIDEOS.length;
  const safeVideoIndex = Math.min(activeVideoIndex, Math.max(0, totalVideos - 1));
  const activeVideo = totalVideos > 0 ? GALLERY_VIDEOS[safeVideoIndex] : null;
  const canGoPrevVideo = totalVideos > 1 && safeVideoIndex > 0;
  const canGoNextVideo = totalVideos > 1 && safeVideoIndex < totalVideos - 1;

  // Reveal animations on scroll (immediateRender: false prevents header getting stuck at opacity: 0)
  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".gallery-header-reveal", {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          immediateRender: false,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 92%",
            once: true,
          },
        });
      });
    }, sectionRef);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      mm.revert();
      ctx.revert();
    };
  }, []);

  // Lazy-load active carousel video metadata only when the carousel nears viewport
  useEffect(() => {
    const el = carouselSectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setCarouselInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(0, Math.min(totalImagePages - 1, nextPage));
    setImagePage(clamped);

    // On mobile, if the grid top scrolled far above the viewport, bring page top back into view
    const gridEl = imageGridRef.current;
    if (gridEl && window.innerWidth < 768) {
      const rect = gridEl.getBoundingClientRect();
      if (rect.top < 96) {
        gridEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  // Lightbox controls (preserving current image pagination page)
  const openImageLightbox = (globalIndex: number) => {
    setLightboxImageIndex(globalIndex);
    const dialog = lightboxDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeImageLightbox = () => {
    const dialog = lightboxDialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setLightboxImageIndex(null);
  };

  const showPrevLightboxImage = useCallback(() => {
    if (GALLERY_IMAGES.length === 0) return;
    setLightboxImageIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
    );
  }, []);

  const showNextLightboxImage = useCallback(() => {
    if (GALLERY_IMAGES.length === 0) return;
    setLightboxImageIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GALLERY_IMAGES.length
    );
  }, []);

  useEffect(() => {
    if (lightboxImageIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrevLightboxImage();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNextLightboxImage();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxImageIndex, showNextLightboxImage, showPrevLightboxImage]);

  // Video carousel navigation (non-circular, pauses & resets previous video)
  const goToVideo = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= totalVideos || nextIndex === safeVideoIndex) {
        return;
      }
      const currentVideo = carouselVideoRef.current;
      if (currentVideo) {
        currentVideo.pause();
        currentVideo.currentTime = 0;
      }
      setActiveVideoIndex(nextIndex);
    },
    [safeVideoIndex, totalVideos]
  );

  const handleCarouselKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    // Do not intercept arrow keys while user interacts with native video controls or inputs
    if (
      target instanceof HTMLVideoElement ||
      target instanceof HTMLInputElement ||
      target instanceof HTMLTextAreaElement ||
      target instanceof HTMLSelectElement
    ) {
      return;
    }

    if (e.key === "ArrowLeft" && canGoPrevVideo) {
      e.preventDefault();
      goToVideo(safeVideoIndex - 1);
    } else if (e.key === "ArrowRight" && canGoNextVideo) {
      e.preventDefault();
      goToVideo(safeVideoIndex + 1);
    }
  };

  const handleCarouselTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    const target = e.target as HTMLElement | null;
    let inControls = false;

    // Avoid interfering with native video scrubbing bar at the bottom of the video element
    if (target instanceof HTMLVideoElement) {
      const rect = target.getBoundingClientRect();
      if (touch.clientY >= rect.bottom - 56) {
        inControls = true;
      }
    }

    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      inControls,
    };
  };

  const handleCarouselTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.inControls || e.changedTouches.length !== 1) return;

    const touch = e.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0 && canGoNextVideo) {
        goToVideo(safeVideoIndex + 1);
      } else if (dx > 0 && canGoPrevVideo) {
        goToVideo(safeVideoIndex - 1);
      }
    }
  };

  const activeVideoDims = parseAspectRatio(activeVideo?.aspectRatio);
  const isActiveVideoLandscape = activeVideoDims.width >= activeVideoDims.height;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="scroll-mt-20 border-t border-white/10 bg-[#080808] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="gallery-header-reveal mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-tech mb-3 text-xs tracking-[0.28em] text-accent uppercase">
              INSIDE GUHA FITNESS
            </p>
            <h2
              id="gallery-heading"
              className="font-display text-[clamp(3rem,6.5vw,6.2rem)] font-extrabold leading-[0.86] tracking-[-0.025em] text-white uppercase"
            >
              GUHA&apos;S <span className="text-accent">ZONE</span>
            </h2>
            <p className="font-mono-tech mt-3 text-xs font-medium tracking-[0.26em] text-[#A0A0A0] uppercase sm:text-sm">
              NO FILTER, JUST FITNESS
            </p>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
            Real training floor photographs and gym reels from our
            Talaghattapura space — calibrated equipment, turf lanes, and daily
            energy.
          </p>
        </div>

        {/* PART 1: Paginated Gym Image Gallery (6 images per page) */}
        <div ref={imageGridRef} className="scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono-tech text-xs tracking-[0.22em] text-white uppercase">
              01 / Gym Photographs
            </p>
            <p className="font-mono-tech text-xs tracking-[0.18em] text-[#A0A0A0] uppercase">
              Showing{" "}
              <span className="text-accent">
                {String(safeImagePage * IMAGES_PER_PAGE + 1).padStart(2, "0")}
                &ndash;
                {String(
                  safeImagePage * IMAGES_PER_PAGE + paginatedImages.length
                ).padStart(2, "0")}
              </span>{" "}
              of {String(GALLERY_IMAGES.length).padStart(2, "0")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 min-[375px]:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
            {paginatedImages.map((item, idx) => {
              const globalIndex = safeImagePage * IMAGES_PER_PAGE + idx;
              return (
                <figure
                  key={item.id}
                  data-cursor="VIEW"
                  className="group overflow-hidden border border-white/10 bg-[#121212] transition-all duration-300 hover:border-accent/80 hover:shadow-[0_0_28px_rgba(247,216,68,0.08)]"
                >
                  <button
                    type="button"
                    onClick={() => openImageLightbox(globalIndex)}
                    aria-label={`Open ${item.title} in lightbox`}
                    className="relative block w-full cursor-pointer text-left focus-visible:outline-2"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#080808]">
                      <Image
                        src={item.src}
                        alt={item.alt || item.title}
                        fill
                        sizes="(max-width: 374px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        loading="lazy"
                        quality={85}
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-35"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3.5 right-3.5 inline-flex h-8 w-8 items-center justify-center border border-white/20 bg-[#080808]/80 text-accent opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>

                  <figcaption className="border-t border-white/10 px-4 py-4 sm:px-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[0.65rem] tracking-[0.2em] text-accent uppercase">
                        {String(globalIndex + 1).padStart(2, "0")} /{" "}
                        {String(GALLERY_IMAGES.length).padStart(2, "0")}
                      </span>
                      <span className="font-mono-tech text-[0.6rem] tracking-[0.18em] text-[#A0A0A0] uppercase">
                        {item.aspectRatio}
                      </span>
                    </div>
                    <h3 className="font-display mt-1.5 text-xl font-bold tracking-tight text-white uppercase transition-colors duration-200 group-hover:text-accent sm:text-2xl">
                      {item.title}
                    </h3>
                  </figcaption>
                </figure>
              );
            })}
          </div>

          {/* Image Pagination Controls */}
          {totalImagePages > 1 && (
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 sm:mt-10">
              <div className="flex items-center gap-3">
                {hasPrevPage && (
                  <button
                    type="button"
                    onClick={() => handlePageChange(safeImagePage - 1)}
                    className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 border border-accent bg-accent px-6 py-3 font-mono-tech text-xs font-bold tracking-[0.18em] text-accent-ink uppercase transition-all duration-200 hover:border-white hover:bg-white active:scale-[0.98]"
                  >
                    <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                    <span>PREVIOUS PAGE</span>
                  </button>
                )}
              </div>

              <p className="font-mono-tech text-xs tracking-[0.2em] text-[#A0A0A0] uppercase">
                Page{" "}
                <span className="text-white">
                  {String(safeImagePage + 1).padStart(2, "0")}
                </span>{" "}
                / {String(totalImagePages).padStart(2, "0")}
              </p>

              <div className="flex items-center gap-3">
                {hasNextPage && (
                  <button
                    type="button"
                    onClick={() => handlePageChange(safeImagePage + 1)}
                    className="inline-flex min-h-12 cursor-pointer items-center gap-2.5 border border-accent bg-accent px-6 py-3 font-mono-tech text-xs font-bold tracking-[0.18em] text-accent-ink uppercase transition-all duration-200 hover:border-white hover:bg-white active:scale-[0.98]"
                  >
                    <span>NEXT PAGE</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* PART 2: Interactive Gym Video Carousel (1 active video at a time) */}
        {activeVideo && (
          <div
            ref={carouselSectionRef}
            className="mt-20 border-t border-white/10 pt-16 sm:mt-24 sm:pt-20"
          >
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-tech mb-2 text-xs tracking-[0.26em] text-accent uppercase">
                  02 / Video Reels
                </p>
                <h3 className="font-display text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl lg:text-5xl">
                  INSIDE THE <span className="text-accent">TRAINING FLOOR</span>
                </h3>
              </div>
              <p className="font-mono-tech text-[0.7rem] tracking-[0.18em] text-[#A0A0A0] uppercase">
                Use arrows, swipe, or left/right keys to browse reels
              </p>
            </div>

            {/* Focusable, Swipeable Carousel Region (Single Arrow DOM Nodes via Responsive Grid) */}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="GUHA'S ZONE video carousel"
              tabIndex={0}
              onKeyDown={handleCarouselKeyDown}
              onTouchStart={handleCarouselTouchStart}
              onTouchEnd={handleCarouselTouchEnd}
              className="touch-pan-y rounded-sm focus-visible:outline-2"
            >
              <div className="mx-auto grid max-w-5xl grid-cols-2 items-center gap-y-5 md:grid-cols-[3.5rem_1fr_3.5rem] md:gap-x-6 lg:gap-x-8">
                {/* Centered Active Video Container + Title (Row 1 full width on mobile, Center col on md+) */}
                <div className="col-span-2 flex w-full flex-col items-center md:col-span-1 md:col-start-2 md:row-start-1">
                  <div
                    key={activeVideo.id}
                    className={`gallery-video-enter flex w-full flex-col items-center border border-accent/35 bg-[#121212] p-2.5 shadow-[0_0_45px_rgba(247,216,68,0.07)] sm:p-4 ${
                      isActiveVideoLandscape
                        ? "max-w-[820px]"
                        : "max-w-[380px] sm:max-w-[400px]"
                    }`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#080808] ${
                        isActiveVideoLandscape
                          ? "aspect-video"
                          : "aspect-[9/16] max-h-[68dvh]"
                      }`}
                    >
                      <video
                        ref={carouselVideoRef}
                        key={activeVideo.id}
                        controls
                        playsInline
                        preload={carouselInView ? "metadata" : "none"}
                        poster={activeVideo.poster}
                        aria-label={activeVideo.alt || activeVideo.title}
                        className="block h-full w-full bg-[#080808] object-contain"
                      >
                        <source src={activeVideo.src} type="video/mp4" />
                      </video>
                    </div>
                  </div>

                  {/* Active Video Title & Metadata */}
                  <div className="mt-5 flex w-full max-w-[820px] flex-col items-center text-center">
                    <div className="flex flex-wrap items-center justify-center gap-3 font-mono-tech text-[0.68rem] tracking-[0.2em] text-accent uppercase">
                      <span className="inline-flex items-center gap-1.5">
                        <Film aria-hidden="true" className="h-3.5 w-3.5" />
                        {activeVideo.category}
                      </span>
                      {activeVideo.duration && (
                        <>
                          <span aria-hidden="true" className="text-white/25">
                            &middot;
                          </span>
                          <span>{activeVideo.duration}</span>
                        </>
                      )}
                      <span aria-hidden="true" className="text-white/25">
                        &middot;
                      </span>
                      <span className="text-[#A0A0A0]">
                        {activeVideo.aspectRatio}
                      </span>
                    </div>

                    <h4 className="font-display mt-2 text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl">
                      {activeVideo.title}
                    </h4>

                    {(activeVideo.description || activeVideo.caption) && (
                      <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#A0A0A0] sm:text-sm">
                        {activeVideo.description || activeVideo.caption}
                      </p>
                    )}

                    {/* Video Counter */}
                    <p
                      aria-live="polite"
                      className="font-mono-tech mt-4 border border-white/15 bg-[#121212] px-4 py-2 text-xs font-semibold tracking-[0.24em] text-white uppercase"
                    >
                      <span className="text-accent">
                        {String(safeVideoIndex + 1).padStart(2, "0")}
                      </span>{" "}
                      / {String(totalVideos).padStart(2, "0")}
                    </p>
                  </div>
                </div>

                {/* Previous (<) Circular Button — completely hidden on first/single video */}
                <div className="col-start-1 row-start-2 flex justify-start md:col-start-1 md:row-start-1 md:justify-center">
                  {canGoPrevVideo && (
                    <button
                      type="button"
                      onClick={() => goToVideo(safeVideoIndex - 1)}
                      aria-label="Previous video"
                      className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-accent/70 bg-[#151515] text-accent transition-all duration-200 hover:scale-105 hover:bg-accent hover:text-accent-ink active:scale-95"
                    >
                      <ChevronLeft aria-hidden="true" className="h-5 w-5" />
                    </button>
                  )}
                </div>

                {/* Next (>) Circular Button — completely hidden on last/single video */}
                <div className="col-start-2 row-start-2 flex justify-end md:col-start-3 md:row-start-1 md:justify-center">
                  {canGoNextVideo && (
                    <button
                      type="button"
                      onClick={() => goToVideo(safeVideoIndex + 1)}
                      aria-label="Next video"
                      className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-accent/70 bg-[#151515] text-accent transition-all duration-200 hover:scale-105 hover:bg-accent hover:text-accent-ink active:scale-95"
                    >
                      <ChevronRight aria-hidden="true" className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Image Lightbox Modal (Preserves Current Image Page State) */}
      <dialog
        ref={lightboxDialogRef}
        aria-label="Gallery photograph preview"
        onClose={() => setLightboxImageIndex(null)}
        onClick={(e) => {
          if (e.target === lightboxDialogRef.current) {
            closeImageLightbox();
          }
        }}
        className="gallery-lightbox-dialog m-auto max-h-[94dvh] w-[94vw] max-w-4xl border border-white/15 bg-[#080808] p-0 text-white"
      >
        {selectedLightboxImage && (
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <p className="font-mono-tech text-[0.65rem] tracking-[0.22em] text-accent uppercase">
                  GUHA&apos;S ZONE &middot; GYM PHOTOGRAPH
                </p>
                <h3 className="font-display mt-0.5 text-2xl font-bold tracking-tight text-white uppercase sm:text-3xl">
                  {selectedLightboxImage.title}
                </h3>
              </div>

              <button
                type="button"
                autoFocus
                onClick={closeImageLightbox}
                aria-label="Close image preview"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-white/20 bg-[#151515] text-white transition-colors hover:border-accent hover:text-accent"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex max-h-[70dvh] items-center justify-center overflow-hidden bg-[#050505] p-3 sm:p-6">
              <Image
                src={selectedLightboxImage.src}
                alt={selectedLightboxImage.alt || selectedLightboxImage.title}
                width={selectedLightboxImage.width ?? 1440}
                height={selectedLightboxImage.height ?? 1920}
                sizes="92vw"
                quality={90}
                className="max-h-[64dvh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/10 px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <p className="text-xs leading-relaxed text-[#A0A0A0]">
                {selectedLightboxImage.description ||
                  selectedLightboxImage.caption ||
                  selectedLightboxImage.alt ||
                  selectedLightboxImage.title}
              </p>

              {GALLERY_IMAGES.length > 1 && (
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={showPrevLightboxImage}
                    aria-label="Previous image"
                    className="inline-flex h-10 cursor-pointer items-center gap-1.5 border border-white/20 bg-[#151515] px-3.5 font-mono-tech text-[0.65rem] tracking-[0.16em] text-white uppercase transition-colors hover:border-accent hover:text-accent"
                  >
                    <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                    <span>Prev</span>
                  </button>
                  <span className="font-mono-tech px-2 text-[0.65rem] text-[#A0A0A0]">
                    {String((lightboxImageIndex ?? 0) + 1).padStart(2, "0")} /{" "}
                    {String(GALLERY_IMAGES.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={showNextLightboxImage}
                    aria-label="Next image"
                    className="inline-flex h-10 cursor-pointer items-center gap-1.5 border border-white/20 bg-[#151515] px-3.5 font-mono-tech text-[0.65rem] tracking-[0.16em] text-white uppercase transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Next</span>
                    <ChevronRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
