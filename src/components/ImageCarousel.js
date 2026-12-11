import { useRef, useEffect, useState, useCallback, useMemo } from "react";
import { XMarkIcon } from "@heroicons/react/20/solid";

/**
 * images: [
 *   {
 *     src: string,
 *     alt: string,
 *     title?: string,
 *     caption?: string,
 *     position?: string, // ex.: "center 20%"
 *     size?: "xs" | "sm" | "md" | "lg" | "xl"
 *   }
 * ]
 */
export default function ImageCarousel({
  images = [],
  noirMode = false,
  parallaxStrength = 14,
  autoScrollSpeed = 0.85,
}) {
  const scrollerRef = useRef(null);
  const slideRefs = useRef([]);
  const isHovered = useRef(false);
  const isTouching = useRef(false);

  // Estado contínuo para inércia suave (lerp)
  const currentScroll = useRef(0);
  const targetScroll = useRef(0);
  const drag = useRef({ active: false, startX: 0, startTarget: 0, moved: false });
  const [activeLightbox, setActiveLightbox] = useState(null);

  // Triplica para loop infinito contínuo
  const loopedImages = useMemo(() => {
    if (!images.length) return [];
    return [...images, ...images, ...images];
  }, [images]);

  // Normaliza o scroll dentro do bloco central sem tranco
  const normalizeScroll = useCallback((el) => {
    const setWidth = el.scrollWidth / 3;
    if (!setWidth) return;

    if (targetScroll.current >= setWidth * 2) {
      targetScroll.current -= setWidth;
      currentScroll.current -= setWidth;
      el.scrollLeft = currentScroll.current;
    } else if (targetScroll.current <= setWidth * 0.15) {
      targetScroll.current += setWidth;
      currentScroll.current += setWidth;
      el.scrollLeft = currentScroll.current;
    }
  }, []);

  // Parallax interno horizontal de cada retrato
  const updateParallax = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const viewportCenter = el.getBoundingClientRect().left + el.clientWidth / 2;

    slideRefs.current.forEach((slide) => {
      if (!slide) return;
      const rect = slide.getBoundingClientRect();
      if (rect.right < -240 || rect.left > window.innerWidth + 240) return;

      const slideCenter = rect.left + rect.width / 2;
      const dist = (slideCenter - viewportCenter) / el.clientWidth;
      const clamped = Math.max(-1.25, Math.min(1.25, dist));
      slide.style.setProperty("--parallax-x", `${clamped * parallaxStrength}%`);
    });
  }, [parallaxStrength]);

  // Posiciona inicialmente no bloco do meio
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !images.length) return;

    const setInitial = () => {
      const setWidth = el.scrollWidth / 3;
      currentScroll.current = setWidth;
      targetScroll.current = setWidth;
      el.scrollLeft = setWidth;
      updateParallax();
    };

    setInitial();
    window.addEventListener("resize", setInitial);
    return () => window.removeEventListener("resize", setInitial);
  }, [images, updateParallax]);

  // Sincroniza quando o usuário arrasta nativamente pelo touch no mobile
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onNativeScroll = () => {
      if (isTouching.current) {
        currentScroll.current = el.scrollLeft;
        targetScroll.current = el.scrollLeft;
        normalizeScroll(el);
        updateParallax();
      }
    };

    el.addEventListener("scroll", onNativeScroll, { passive: true });
    return () => el.removeEventListener("scroll", onNativeScroll);
  }, [normalizeScroll, updateParallax]);

  // Loop principal: auto-scroll + interpolação suave do drag + parallax
  useEffect(() => {
    let rafId;
    const el = scrollerRef.current;
    if (!el || !images.length) return;

    const tick = () => {
      if (isTouching.current) {
        currentScroll.current = el.scrollLeft;
        targetScroll.current = el.scrollLeft;
        normalizeScroll(el);
        updateParallax();
        rafId = requestAnimationFrame(tick);
        return;
      }

      if (!drag.current.active && !activeLightbox) {
        if (!isHovered.current) {
          targetScroll.current += autoScrollSpeed;
        }
      }

      const ease = drag.current.active ? 0.35 : 0.11;
      currentScroll.current += (targetScroll.current - currentScroll.current) * ease;
      el.scrollLeft = currentScroll.current;

      normalizeScroll(el);
      updateParallax();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [images, autoScrollSpeed, activeLightbox, normalizeScroll, updateParallax]);

  // Arrastar clicando e segurando com o mouse
  const onPointerDown = (e) => {
    if (e.pointerType === "touch") return;
    const el = scrollerRef.current;
    drag.current = {
      active: true,
      startX: e.clientX,
      startTarget: targetScroll.current,
      moved: false,
    };
    el.classList.add("is-dragging");
  };

  const onPointerMove = (e) => {
    if (!drag.current.active || e.pointerType === "touch") return;
    const delta = e.clientX - drag.current.startX;
    if (Math.abs(delta) > 5) drag.current.moved = true;
    targetScroll.current = drag.current.startTarget - delta * 1.15;
  };

  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    scrollerRef.current?.classList.remove("is-dragging");
    setTimeout(() => {
      drag.current.moved = false;
    }, 50);
  };

  // Gestos nativos de toque no mobile
  const onTouchStart = () => {
    isTouching.current = true;
    drag.current.moved = false;
  };

  const onTouchMove = () => {
    drag.current.moved = true;
  };

  const onTouchEnd = () => {
    const el = scrollerRef.current;
    if (el) {
      currentScroll.current = el.scrollLeft;
      targetScroll.current = el.scrollLeft;
      normalizeScroll(el);
    }
    setTimeout(() => {
      isTouching.current = false;
      drag.current.moved = false;
    }, 80);
  };

  // Tamanhos retrato bem contrastantes + deslocamento vertical escalonado
  const getDioramaPortrait = (size, index) => {
    const pattern = ["xl", "sm", "lg", "xs", "xl", "md"];
    const variant = size || pattern[index % pattern.length];

    switch (variant) {
      case "xs":
        return {
          dims: "w-[clamp(140px,15vw,190px)] h-[clamp(190px,22vw,260px)]",
          offsetY: "translate-y-4",
        };
      case "sm":
        return {
          dims: "w-[clamp(185px,21vw,265px)] h-[clamp(260px,31vw,370px)]",
          offsetY: "translate-y-8",
        };
      case "md":
        return {
          dims: "w-[clamp(210px,24vw,310px)] h-[clamp(300px,36vw,430px)]",
          offsetY: "-translate-y-4",
        };
      case "lg":
        return {
          dims: "w-[clamp(245px,28vw,370px)] h-[clamp(360px,44vw,520px)]",
          offsetY: "-translate-y-6",
        };
      case "xl":
      default:
        return {
          dims: "w-[clamp(275px,32vw,430px)] h-[clamp(420px,52vw,620px)]",
          offsetY: "translate-y-2",
        };
    }
  };

  return (
    <div className="relative w-full overflow-x-clip select-none">
      <style>{`
        .diorama-track {
          display: flex;
          align-items: center;
          gap: clamp(1.25rem, 2.4vw, 2.5rem);
          overflow-x: auto;
          scrollbar-width: none;
          cursor: grab;
          padding-block: 3rem;
          padding-inline: 0;
          margin-inline: 0;
          -webkit-overflow-scrolling: touch;
          touch-action: pan-x pan-y;
        }
        .diorama-track::-webkit-scrollbar { display: none; }
        .diorama-track.is-dragging { cursor: grabbing; }

        .diorama-slide {
          --parallax-x: 0%;
          flex: none;
          position: relative;
          overflow: hidden;
        }

        .diorama-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transform: translate3d(var(--parallax-x), 0, 0) scale(1.26);
          transition: filter 0.45s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        .diorama-slide:hover .diorama-img {
          transform: translate3d(var(--parallax-x), 0, 0) scale(1.32);
        }
      `}</style>

      <div
        ref={scrollerRef}
        className="diorama-track"
        onMouseEnter={() => {
          isHovered.current = true;
        }}
        onMouseLeave={() => {
          isHovered.current = false;
          endDrag();
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchEnd}
      >
        {loopedImages.map((image, index) => {
          const { dims, offsetY } = getDioramaPortrait(image.size, index);
          const displayTitle = image.title || image.alt;

          return (
            <figure
              key={`${image.src}-${index}`}
              ref={(el) => (slideRefs.current[index] = el)}
              onClick={() => {
                if (!drag.current.moved) setActiveLightbox(image);
              }}
              className={`diorama-slide group m-0 cursor-pointer rounded-xl bg-neutral-100 dark:bg-neutral-900 ${dims} ${offsetY}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                draggable={false}
                className={`diorama-img ${
                  noirMode ? "grayscale contrast-110 group-hover:grayscale-0" : ""
                }`}
                style={{ objectPosition: image.position || "center 20%" }}
              />

              {/* Texto no hover na parte inferior */}
              {(displayTitle || image.caption) && (
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pt-10 pb-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {displayTitle && (
                    <span className="translate-y-1 text-xs font-medium tracking-wide text-white transition-transform duration-300 group-hover:translate-y-0 sm:text-sm">
                      {displayTitle}
                    </span>
                  )}
                  {image.caption && (
                    <span className="mt-0.5 translate-y-1 text-[11px] text-neutral-200 transition-transform duration-300 group-hover:translate-y-0 sm:text-xs">
                      {image.caption}
                    </span>
                  )}
                </figcaption>
              )}
            </figure>
          );
        })}
      </div>

      {/* Lightbox ao clicar */}
      {activeLightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setActiveLightbox(null)}
            className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            aria-label="Fechar visualização"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>

          <div
            className="max-h-[90vh] max-w-4xl overflow-hidden rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightbox.src}
              alt={activeLightbox.alt}
              className="max-h-[82vh] w-auto rounded-xl object-contain"
            />
            {(activeLightbox.title || activeLightbox.caption || activeLightbox.alt) && (
              <div className="mt-3 text-center text-white">
                <p className="text-sm font-medium">
                  {activeLightbox.title || activeLightbox.alt}
                </p>
                {activeLightbox.caption && (
                  <p className="mt-0.5 text-xs text-neutral-400">
                    {activeLightbox.caption}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}