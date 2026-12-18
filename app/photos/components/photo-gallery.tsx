"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Transition,
} from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Grid3x3,
  RectangleVertical,
  X,
} from "lucide-react";
import type { PHOTOS_METADATA } from "@/scripts/image-metadata";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Copyright } from "@/components/ui/copyright";
import { cn } from "@/lib/utils";

type Photo = (typeof PHOTOS_METADATA)[number];
type MobileLayout = "default" | "compact";

interface PhotoGalleryProps {
  photos: readonly Photo[];
}

const iconTransition = {
  type: "spring" as const,
  duration: 0.3,
  bounce: 0,
};

const lightboxTransition = {
  type: "spring",
  duration: 0.3,
  bounce: 0,
} as const satisfies Transition;

const lightboxButtonClass =
  "group flex items-center justify-center size-12 lg:size-10 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all active:scale-[0.96] active:opacity-70 ring-1 ring-white/20 hover:ring-white/50 cursor-pointer select-none";

function getContentMotion(delay: number, skipAnimation: boolean) {
  if (skipAnimation) {
    return {
      initial: { opacity: 1 },
      animate: { opacity: 1 },
    };
  }

  return {
    initial: { opacity: 0, y: 12, scale: 0.96, filter: "blur(4px)" },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: { ...lightboxTransition, delay },
    },
  };
}

/** Thumbnails in the first rows of the grid, loaded right away. */
const THUMBNAILS_ABOVE_FOLD = 6;

/** Whether a carousel slide is the active one or directly beside it (looping). */
function isNearIndex(index: number, activeIndex: number, length: number) {
  const distance = Math.abs(index - activeIndex);
  return Math.min(distance, length - distance) <= 1;
}

/**
 * Computes inline style props for a lightbox image to maintain its aspect ratio
 * and responsive sizing based on viewport width and dynamic viewport height (dvh).
 */
function getLightboxImageStyle(
  width: number,
  height: number,
  isMobile: boolean
) {
  const maxWidth = isMobile ? "100vw" : "90vw";
  return {
    aspectRatio: `${width} / ${height}`,
    width: `min(${maxWidth}, calc(85dvh * ${width} / ${height}))`,
    willChange: "transform",
    transformOrigin: "center center",
  };
}

export function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState(0);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [mobileLayout, setMobileLayout] = useState<MobileLayout>("compact");
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const carouselApiRef = useRef(carouselApi);

  carouselApiRef.current = carouselApi;

  const handleToggleLayout = () => {
    setMobileLayout((prev) => (prev === "compact" ? "default" : "compact"));
  };

  const handleOpenPhoto = (index: number) => {
    setOpenIndex(index);
    setActiveIndex(index);
    setIsOpen(true);
  };

  const handlePrevious = () => carouselApi?.scrollPrev();
  const handleNext = () => carouselApi?.scrollNext();

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobileViewport(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!carouselApi) return;

    const onSelect = () => {
      setActiveIndex(carouselApi.selectedScrollSnap());
    };

    onSelect();
    carouselApi.on("select", onSelect);
    return () => {
      carouselApi.off("select", onSelect);
    };
  }, [carouselApi]);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        carouselApiRef.current?.scrollPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        carouselApiRef.current?.scrollNext();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const activePhoto = photos[activeIndex];
  const isCompact = mobileLayout === "compact";

  return (
    <>
      <div className="mb-3 flex justify-end -mx-2.5 lg:hidden">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="rounded-full size-10 active:opacity-70"
          aria-label={
            isCompact
              ? "Switch to single column layout"
              : "Switch to grid layout"
          }
          aria-pressed={isCompact}
          onClick={handleToggleLayout}
        >
          <span className="relative size-5">
            <AnimatePresence mode="popLayout" initial={false}>
              {isCompact ? (
                <motion.span
                  key="single-column"
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
                  transition={iconTransition}
                >
                  <RectangleVertical className="!size-5" aria-hidden />
                </motion.span>
              ) : (
                <motion.span
                  key="grid"
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.25, filter: "blur(4px)" }}
                  transition={iconTransition}
                >
                  <Grid3x3 className="!size-5" aria-hidden />
                </motion.span>
              )}
            </AnimatePresence>
          </span>
        </Button>
      </div>

      <div
        className={cn(
          "grid gap-px  -mx-5 w-[calc(100%+2.5rem)] sm:mx-0 sm:w-full",
          isCompact ? "grid-cols-3" : "grid-cols-1",
          "lg:grid-cols-3 lg:gap-5 lg:bg-transparent lg:mx-0 lg:w-full"
        )}
      >
        {photos.map((photo, index) => (
          <button
            key={index}
            onClick={() => handleOpenPhoto(index)}
            className={cn(
              "cursor-pointer group relative aspect-square overflow-hidden",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
              "transition-transform active:scale-[0.995]",
              "rounded-none lg:rounded-xl"
            )}
            aria-label={`Open ${photo.location} photo from ${photo.date}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes={
                isCompact
                  ? "(min-width: 1024px) 220px, 34vw"
                  : "(min-width: 1024px) 220px, 100vw"
              }
              loading={index < THUMBNAILS_ABOVE_FOLD ? "eager" : "lazy"}
              fetchPriority={index < THUMBNAILS_ABOVE_FOLD ? "high" : "auto"}
              className="bg-border h-full w-full object-cover"
            />
          </button>
        ))}
      </div>

      <div className="mt-12 hidden items-center justify-end border-t border-border/50 pt-8 text-sm text-muted-foreground lg:flex">
        <div>
          <Copyright />
        </div>
      </div>

      <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
        {isOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
            </Dialog.Overlay>

            <Dialog.Title className="sr-only">
              {activePhoto.location} photo from {activePhoto.date}
            </Dialog.Title>
            <Dialog.Description className="sr-only">
              {activePhoto.alt}
            </Dialog.Description>

            <Dialog.Content
              asChild
              forceMount
              onOpenAutoFocus={(e) => e.preventDefault()}
            >
              <div
                className="fixed inset-0 z-50 flex items-center justify-center px-0 py-4 lg:p-4 outline-none"
                onClick={() => setIsOpen(false)}
              >
                <div
                  className="flex flex-col items-center w-full lg:max-w-4xl lg:w-fit"
                  onClick={(e) => e.stopPropagation()}
                >
                  <motion.div
                    className="relative w-full max-h-[85dvh] lg:max-w-[90vw] shrink-0 overflow-hidden bg-slate-50/30 [clip-path:inset(1)]"
                    style={getLightboxImageStyle(
                      activePhoto.width,
                      activePhoto.height,
                      isMobileViewport
                    )}
                    {...getContentMotion(
                      0,
                      prefersReducedMotion || isMobileViewport
                    )}
                  >
                    <Carousel
                      setApi={setCarouselApi}
                      opts={{
                        loop: photos.length > 1,
                        startIndex: openIndex,
                        duration: prefersReducedMotion ? 0 : 25,
                      }}
                      className="h-full w-full"
                    >
                      <CarouselContent className="-ml-0 h-full">
                        {photos.map((photo, index) => (
                          <CarouselItem
                            key={photo.src}
                            className="pl-0 basis-full h-full"
                          >
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              width={photo.width}
                              height={photo.height}
                              sizes="(min-width: 1024px) 896px, 100vw"
                              className="size-full object-contain outline-1 -outline-offset-1 outline-white/10"
                              // Load the open photo and its neighbours; the rest wait until reached.
                              loading={
                                isNearIndex(index, activeIndex, photos.length)
                                  ? "eager"
                                  : "lazy"
                              }
                              draggable={false}
                            />
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                    </Carousel>
                  </motion.div>

                  <div className="mt-4 lg:mt-6 text-center max-w-sm">
                    <p className="text-sm text-white/90 font-medium">
                      {activePhoto.location} · {activePhoto.date}
                    </p>
                  </div>

                  <div className="mt-4 flex gap-6 items-center">
                    <button
                      onClick={handlePrevious}
                      className={lightboxButtonClass}
                      aria-label="Previous photo"
                      title="Previous photo"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <span className="text-xs text-white/60 min-w-[50px] text-center tabular-nums">
                      {activeIndex + 1} / {photos.length}
                    </span>
                    <button
                      onClick={handleNext}
                      className={lightboxButtonClass}
                      aria-label="Next photo"
                      title="Next photo"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>

                <Dialog.Close asChild>
                  <button
                    type="button"
                    className="absolute top-2 right-2 lg:top-4 lg:right-4 flex items-center justify-center size-10 rounded-full bg-gray-950/95 md:bg-white/10 md:hover:bg-white/20 text-white transition-all active:scale-[0.96] active:opacity-70 ring-1 ring-white/40 md:ring-white/20 hover:ring-white/50 cursor-pointer"
                    aria-label="Close lightbox"
                    title="Close"
                  >
                    <X size={20} />
                  </button>
                </Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </Dialog.Root>
    </>
  );
}
