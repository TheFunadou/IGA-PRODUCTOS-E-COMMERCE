import type {
    PromoAlign,
    PromoGap,
    PromoSize,
    PromoView,
    PromoWeight,
} from "./promotions.types";

export const PROMO_SIZE_CLASS: Record<PromoSize, string> = {
    "2xs": "text-[0.625rem] leading-tight",
    xs: "text-xs leading-tight",
    sm: "text-sm leading-snug",
    base: "text-base leading-snug",
    md: "text-lg leading-snug",
    lg: "text-xl leading-tight",
    xl: "text-2xl leading-tight",
    "2xl": "text-3xl leading-[1.05]",
    "3xl": "text-4xl leading-[1.02]",
    "4xl": "text-5xl leading-[0.98]",
};

export const PROMO_WEIGHT_CLASS: Record<PromoWeight, string> = {
    light: "font-light",
    normal: "font-normal",
    bold: "font-bold",
};

export const PROMO_ALIGN_CLASS: Record<PromoAlign, string> = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
    justify: "text-justify",
};

export const PROMO_GAP_PX: Record<PromoGap, number> = {
    s: 4,
    base: 8,
    lg: 12,
    xl: 16,
};

/**
 * Un carrusel usa una sola orientación: si se mezclan, la fila adopta la
 * altura de la tarjeta más alta. El admin agrupa por orientación.
 */
export const PROMO_VIEW_CLASS: Record<PromoView, string> = {
    vertical:
        "w-[74vw] max-w-[17rem] shrink-0 snap-start aspect-[5/8] sm:w-[15.5rem] lg:w-[16.5rem]",
    horizontal:
        "w-[86vw] max-w-[30rem] shrink-0 snap-start aspect-[8/5] sm:w-[27rem]",
};

export const PROMO_CARD_BASE =
    "group relative isolate overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/5 " +
    "transition-transform duration-300 will-change-transform";

export const PROMO_FOCUS =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-base-100";
