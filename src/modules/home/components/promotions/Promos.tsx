import { useEffect, useMemo, useRef } from "react";
import { PromosCarousel } from "./PromosCarousel";
import { useHomePromotions } from "./useHomePromotions";
import { phPromoClick, phPromoImpression } from "../../../analytics/PostHogEvents";
import type { PromoAction, PromoItem } from "./promotions.types";

const seenImpressions = new Set<string>();

const actionTarget = (action: PromoAction): string | undefined => {
    switch (action.type) {
        case "internal":
            return action.to;
        case "external":
            return action.href;
        case "category":
            return action.category;
        case "product":
            return `${action.category}/${action.slug}/${action.sku}`;
        case "custom":
            return action.handler;
        default:
            return undefined;
    }
};

const PromosSkeleton = () => (
    <div className="flex gap-3 overflow-hidden pb-2" aria-hidden="true">
        {[0, 1, 2].map((index) => (
            <div
                key={index}
                className="aspect-[5/8] w-[74vw] max-w-[17rem] shrink-0 animate-pulse rounded-2xl bg-base-300/70 sm:w-[15.5rem] lg:w-[16.5rem]"
            />
        ))}
    </div>
);

const Promos = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const { data, isLoading } = useHomePromotions();
    const content = useMemo(() => data?.content ?? [], [data]);

    useEffect(() => {
        if (content.length === 0) return;
        const root = sectionRef.current;
        if (!root || typeof IntersectionObserver === "undefined") return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.getAttribute("data-promo-id");
                    observer.unobserve(entry.target);
                    if (!id || seenImpressions.has(id)) return;

                    const index = content.findIndex((item) => item.id === id);
                    const item = content[index];
                    if (!item) return;

                    seenImpressions.add(id);
                    phPromoImpression({
                        promo_id: item.id,
                        promo_position: index,
                        promo_view: item.view,
                    });
                });
            },
            { threshold: 0.5 }
        );

        root.querySelectorAll<HTMLElement>("[data-promo-id]").forEach((node) => {
            observer.observe(node);
        });

        return () => observer.disconnect();
    }, [content]);

    const handleAction = (item: PromoItem, action: PromoAction) => {
        if (!action || action.type === "none") return;
        phPromoClick({
            promo_id: item.id,
            promo_position: content.findIndex((entry) => entry.id === item.id),
            promo_view: item.view,
            action_type: action.type,
            target: actionTarget(action),
        });
    };

    if (isLoading) {
        return (
            <section
                ref={sectionRef}
                className="w-full px-4 pt-6 sm:px-8 sm:pt-8 lg:px-20 lg:pt-10"
                aria-label="Promociones"
            >
                <PromosSkeleton />
            </section>
        );
    }

    if (content.length === 0) return null;

    return (
        <section
            ref={sectionRef}
            className="w-full px-4 pt-6 sm:px-8 sm:pt-8 lg:px-20 lg:pt-10"
            aria-label="Promociones de la tienda"
        >
            <PromosCarousel
                content={content}
                onAction={handleAction}
                ariaLabel="Promociones de la tienda"
            />
        </section>
    );
};

export default Promos;
