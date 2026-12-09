import type { ComponentType } from "react";

export type PromoView = "vertical" | "horizontal";

export type PromoSize =
    | "2xs"
    | "xs"
    | "sm"
    | "base"
    | "md"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl"
    | "4xl";

export type PromoAlign = "left" | "center" | "right" | "justify";
export type PromoWeight = "light" | "normal" | "bold";
export type PromoGap = "s" | "base" | "lg" | "xl";
export type PromoTextPosition = "top" | "center" | "bottom";

export type PromoText = {
    text: string;
    size?: PromoSize;
    textAlignment?: PromoAlign;
    style?: PromoWeight;
    italic?: boolean;
    color?: string;
    maxLines?: number;
};

export type PromoMedia =
    | {
        kind: "image";
        src: string;
        alt?: string;
        focalPoint?: { x: number; y: number };
    }
    | {
        kind: "video";
        src: string;
        webm?: string;
        poster: string;
        alt?: string;
        autoplay?: boolean;
        loop?: boolean;
        muted?: boolean;
        objectFit?: "cover" | "contain";
    };

export type PromoAction =
    | { type: "none" }
    | { type: "internal"; to: string }
    | { type: "external"; href: string; newTab?: boolean }
    | { type: "category"; category: string; tags?: string[] }
    | { type: "product"; category: string; slug: string; sku: string }
    | { type: "custom"; handler: string; payload?: Record<string, unknown> };

export type PromoContent = {
    firstText?: PromoText;
    secondText?: PromoText;
    thirdText?: PromoText;
    separation?: PromoGap;
    textPosition?: PromoTextPosition;
    showActionButton?: boolean;
    actionButtonLabel?: string;
    legendText?: string;
    textColor?: string;
    htmlContent?: string;
    htmlCss?: string;
};

export type PromoItem = {
    id: string;
    order?: number;
    enabled?: boolean;
    view: PromoView;
    backgroundColor?: string;
    media?: PromoMedia;
    overlay?: number;
    action?: PromoAction;
    renderer?: { id: string; props?: Record<string, unknown> };
    content: PromoContent;
    schedule?: { startsAt?: string; endsAt?: string };
};

export type PromosContent = PromoItem[];

export type PromotionsPublicResponse = {
    key: string;
    version: number;
    publishedAt: string | null;
    /** Apagado desde el panel: la home oculta la sección aunque haya versión. */
    isEnabled?: boolean;
    items: PromoItem[];
};

export type PromoRendererProps = {
    item: PromoItem;
    props?: Record<string, unknown>;
};

export type PromoRendererRegistry = Record<
    string,
    ComponentType<PromoRendererProps>
>;

export type PromoActionHandler = (
    payload?: Record<string, unknown>
) => void;

export type PromosCarouselProps = {
    content: PromosContent;
    renderers?: PromoRendererRegistry;
    actionHandlers?: Record<string, PromoActionHandler>;
    onAction?: (item: PromoItem, action: PromoAction) => void;
    ariaLabel?: string;
    className?: string;
};
