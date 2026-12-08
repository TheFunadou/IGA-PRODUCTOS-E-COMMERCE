import {
    useCallback,
    useEffect,
    useRef,
    useState,
    type KeyboardEvent,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";
import { PromoCard } from "./PromoCard";
import { PromoVideoPlaybackProvider } from "./PromoVideoPlaybackProvider";
import type { PromosCarouselProps } from "./promotions.types";

const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const PromosCarousel = ({
    content,
    renderers,
    actionHandlers,
    onAction,
    ariaLabel = "Promociones",
    className,
}: PromosCarouselProps) => {
    const trackRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef<number | null>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const updateScrollState = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;
        const maxScroll = track.scrollWidth - track.clientWidth;
        setCanScrollLeft(track.scrollLeft > 4);
        setCanScrollRight(track.scrollLeft < maxScroll - 4);
    }, []);

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        const schedule = () => {
            if (frameRef.current !== null) {
                cancelAnimationFrame(frameRef.current);
            }
            frameRef.current = requestAnimationFrame(() => {
                updateScrollState();
                frameRef.current = null;
            });
        };

        schedule();
        track.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);

        const observer =
            typeof ResizeObserver !== "undefined"
                ? new ResizeObserver(schedule)
                : null;
        observer?.observe(track);

        document.fonts?.ready.then(schedule).catch(() => undefined);

        return () => {
            track.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            observer?.disconnect();
            if (frameRef.current !== null) {
                cancelAnimationFrame(frameRef.current);
            }
        };
    }, [content.length, updateScrollState]);

    const scrollByCard = useCallback((direction: 1 | -1) => {
        const track = trackRef.current;
        if (!track) return;
        const firstCard = track.querySelector<HTMLElement>("[data-promo-id]");
        const gap = 12;
        const amount = firstCard
            ? firstCard.offsetWidth + gap
            : Math.round(track.clientWidth * 0.8);

        track.scrollBy({
            left: direction * amount,
            behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
    }, []);

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "ArrowRight") {
            event.preventDefault();
            scrollByCard(1);
        }
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            scrollByCard(-1);
        }
    };

    if (content.length === 0) return null;

    return (
        <div
            className={clsx("relative", className)}
            role="region"
            aria-roledescription="carrusel"
            aria-label={ariaLabel}
        >
            <div
                ref={trackRef}
                tabIndex={0}
                role="group"
                aria-label={`${ariaLabel}: usa las flechas para navegar`}
                onKeyDown={handleKeyDown}
                className={clsx(
                    "promos-track flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain",
                    "scroll-smooth pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                )}
            >
                <PromoVideoPlaybackProvider>
                    {content.map((item) => (
                        <PromoCard
                            key={item.id}
                            item={item}
                            renderers={renderers}
                            actionHandlers={actionHandlers}
                            onAction={onAction}
                        />
                    ))}
                </PromoVideoPlaybackProvider>
            </div>

            <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Ver promociones anteriores"
                aria-hidden={!canScrollLeft}
                tabIndex={canScrollLeft ? 0 : -1}
                className={clsx(
                    "absolute left-1 top-1/2 z-30 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full",
                    "bg-base-100/90 text-base-content shadow-md ring-1 ring-black/5 backdrop-blur-sm",
                    "transition opacity-100 hover:bg-base-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    !canScrollLeft && "pointer-events-none opacity-0"
                )}
            >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Ver más promociones"
                aria-hidden={!canScrollRight}
                tabIndex={canScrollRight ? 0 : -1}
                className={clsx(
                    "absolute right-1 top-1/2 z-30 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full",
                    "bg-base-100/90 text-base-content shadow-md ring-1 ring-black/5 backdrop-blur-sm",
                    "transition opacity-100 hover:bg-base-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    !canScrollRight && "pointer-events-none opacity-0"
                )}
            >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
        </div>
    );
};
