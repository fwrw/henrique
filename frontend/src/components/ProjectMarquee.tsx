import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import type { Project } from "@/data/projects";

interface ProjectMarqueeProps {
  projects: Project[];
  hoveredKey?: string | null;
  onHover?: (key: string | null) => void;
  interactive?: boolean;
  speed?: number;
  className?: string;
}

function MarqueeImage({
  src,
  targetRatio,
  className,
}: {
  src: string;
  targetRatio: number;
  className: string;
}) {
  const [aspectRatio, setAspectRatio] = useState<number | null>(null);
  const needsZoom =
    aspectRatio !== null &&
    Math.max(aspectRatio / targetRatio, targetRatio / aspectRatio) > 1.25;

  return (
    <img
      src={src}
      alt=""
      draggable={false}
      onLoad={(event) => {
        const image = event.currentTarget;
        setAspectRatio(image.naturalWidth / image.naturalHeight);
      }}
      className={cn(className, needsZoom ? "object-cover" : "object-contain")}
    />
  );
}

export function ProjectMarquee({
  projects,
  hoveredKey = null,
  onHover,
  interactive = true,
  speed = 42,
  className,
}: ProjectMarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const halfWidthRef = useRef(0);
  const pausedRef = useRef(false);
  const reduceMotionRef = useRef(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    pausedRef.current = interactive && hoveredKey !== null;
  }, [hoveredKey, interactive]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const update = () => {
      halfWidthRef.current = track.scrollWidth / 2;
      if (
        halfWidthRef.current > 0 &&
        offsetRef.current < -halfWidthRef.current
      ) {
        offsetRef.current += halfWidthRef.current;
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(track);
    return () => observer.disconnect();
  }, [projects]);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotionRef.current = query.matches;
    const onChange = () => {
      reduceMotionRef.current = query.matches;
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!pausedRef.current && !reduceMotionRef.current) {
        const half = halfWidthRef.current;
        if (half > 0) {
          offsetRef.current -= speed * dt;
          if (offsetRef.current <= -half) {
            offsetRef.current += half;
          }
          track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed]);

  // Repeat the set so one sequence always fills the widest viewport,
  // then duplicate it for the seamless loop.
  const sequence = Array.from({ length: 4 }, () => projects).flat();
  const cards = [...sequence, ...sequence];

  return (
    <div className={cn("marquee-fade w-full overflow-hidden", className)}>
      <div ref={trackRef} className="flex w-max will-change-transform">
        {cards.map((project, index) => {
          const cardKey = `${project.id}-${index}`;
          const isHovered = hoveredKey === cardKey;
          const isDimmed =
            interactive && hoveredKey !== null && !isHovered;
          const imageBrightness = isHovered
            ? "brightness-100"
            : isDimmed
              ? "brightness-[0.28]"
              : interactive
                ? "brightness-[0.68]"
                : "brightness-[0.8]";

          return (
            <Link
              key={cardKey}
              to={`/projetos/${project.id}`}
              onMouseEnter={(event) => {
                if (!interactive) return;
                const bounds = event.currentTarget.getBoundingClientRect();
                setActiveImage(
                  event.clientX < bounds.left + bounds.width / 2 ? 0 : 1,
                );
                onHover?.(cardKey);
              }}
              onMouseMove={(event) => {
                if (!interactive || hoveredKey !== cardKey) return;
                const bounds = event.currentTarget.getBoundingClientRect();
                const pointerX = event.clientX - bounds.left;
                const edgeSize = bounds.width * 0.16;

                if (activeImage === 0 && pointerX > bounds.width - edgeSize) {
                  setActiveImage(1);
                } else if (activeImage === 1 && pointerX < edgeSize) {
                  setActiveImage(0);
                }
              }}
              onMouseLeave={() => {
                if (!interactive) return;
                onHover?.(null);
                setActiveImage(0);
              }}
              onFocus={() => {
                if (!interactive) return;
                setActiveImage(0);
                onHover?.(cardKey);
              }}
              onBlur={() => {
                if (!interactive) return;
                onHover?.(null);
                setActiveImage(0);
              }}
              aria-label={`Ver projeto ${project.title}`}
              className={cn(
                "group relative mr-[30px] aspect-[4/3] h-[27vh] shrink-0 overflow-hidden bg-secondary transition-[width,opacity] duration-500 ease-out motion-reduce:transition-none sm:mr-9 sm:h-[29.25vh] md:mr-12 md:h-[34vh]",
                "w-[36vh] sm:w-[39vh] md:w-[45.33vh]",
                isHovered &&
                  interactive &&
                  "w-[46.5vh] sm:w-[50.25vh] md:w-[57vh]",
              )}
            >
              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 flex transition-opacity duration-500 motion-reduce:transition-none",
                  isHovered && interactive ? "opacity-0" : "opacity-100",
                )}
              >
                {project.marqueeImages.map((image, imageIndex) => (
                  <MarqueeImage
                    key={image}
                    src={image}
                    targetRatio={2 / 3}
                    className={cn(
                      "h-full w-1/2 select-none transition-[filter] duration-500 motion-reduce:transition-none",
                      imageIndex === 0 && "border-r border-background/30",
                      imageBrightness,
                    )}
                  />
                ))}
              </div>

              <div
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 overflow-hidden transition-opacity duration-500 motion-reduce:transition-none",
                  isHovered && interactive ? "opacity-100" : "opacity-0",
                )}
              >
                <div
                  className="flex h-full w-[200%] transition-transform duration-700 ease-in-out motion-reduce:transition-none"
                  style={{
                    transform: `translate3d(-${activeImage * 50}%, 0, 0)`,
                  }}
                >
                  {project.marqueeImages.map((image) => (
                    <MarqueeImage
                      key={image}
                      src={image}
                      targetRatio={
                        isHovered && interactive ? 57 / 34 : 4 / 3
                      }
                      className="h-full w-1/2 shrink-0 select-none"
                    />
                  ))}
                </div>
              </div>

              <div
                className={cn(
                  "absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-background via-background/25 to-transparent p-4 transition-opacity duration-500",
                  isHovered && interactive ? "opacity-100" : "opacity-0",
                )}
              >
                <p className="text-[10px] uppercase tracking-[0.2em] text-foreground/60">
                  {project.tags[0]}
                </p>
                <p className="mt-1 font-display text-lg font-semibold leading-tight md:text-2xl">
                  {project.title}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
