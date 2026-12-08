import type {
    PromoAction,
    PromoContent,
    PromoItem,
    PromoMedia,
    PromoText,
    PromoView,
    PromosContent,
} from "./promotions.types";

type UnknownRecord = Record<string, unknown>;

const isRecord = (value: unknown): value is UnknownRecord =>
    typeof value === "object" && value !== null && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
    typeof value === "string" && value.trim().length > 0 ? value : undefined;

const normalizeText = (raw: unknown): PromoText | undefined => {
    if (typeof raw === "string") {
        return raw.trim() ? { text: raw } : undefined;
    }
    if (!isRecord(raw)) return undefined;
    const text = asString(raw.text);
    if (!text) return undefined;
    return {
        text,
        size: raw.size as PromoText["size"],
        textAlignment: raw.textAlignment as PromoText["textAlignment"],
        style: raw.style as PromoText["style"],
        italic: raw.italic === true,
        color: asString(raw.color),
        maxLines:
            typeof raw.maxLines === "number" && raw.maxLines > 0
                ? raw.maxLines
                : undefined,
    };
};

const normalizeMedia = (raw: unknown): PromoMedia | undefined => {
    if (!isRecord(raw)) return undefined;
    if (raw.kind === "image" && asString(raw.src)) {
        return {
            kind: "image",
            src: asString(raw.src)!,
            alt: asString(raw.alt),
            focalPoint: isRecord(raw.focalPoint)
                ? {
                    x: Number(raw.focalPoint.x) || 0.5,
                    y: Number(raw.focalPoint.y) || 0.5,
                }
                : undefined,
        };
    }
    if (raw.kind === "video" && asString(raw.src)) {
        return {
            kind: "video",
            src: asString(raw.src)!,
            webm: asString(raw.webm),
            poster: asString(raw.poster) ?? "",
            alt: asString(raw.alt),
            autoplay: raw.autoplay !== false,
            loop: raw.loop !== false,
            muted: true,
            objectFit: raw.objectFit === "contain" ? "contain" : "cover",
        };
    }
    return undefined;
};

/**
 * Acepta el contrato actual y dos alias legacy que pudieron quedar en
 * payloads viejos: `backgroundImg` y `backgroundVideo`.
 */
const normalizeMediaWithLegacy = (raw: UnknownRecord): PromoMedia | undefined => {
    const media = normalizeMedia(raw.media);
    if (media) return media;
    if (asString(raw.backgroundImg)) {
        return { kind: "image", src: asString(raw.backgroundImg)! };
    }
    if (asString(raw.backgroundVideo)) {
        return {
            kind: "video",
            src: asString(raw.backgroundVideo)!,
            poster: asString(raw.backgroundPoster) ?? "",
            autoplay: true,
            loop: true,
            muted: true,
            objectFit: "cover",
        };
    }
    return undefined;
};

const normalizeCategoryTags = (raw: unknown): string[] | undefined => {
    if (!Array.isArray(raw)) return undefined;
    const tags = Array.from(
        new Set(
            raw
                .filter((entry): entry is string => typeof entry === "string")
                .map((entry) => entry.trim())
                .filter(Boolean)
        )
    ).slice(0, 8);
    return tags.length > 0 ? tags : undefined;
};

const normalizeAction = (raw: unknown): PromoAction | undefined => {
    if (!isRecord(raw)) return undefined;
    switch (raw.type) {
        case "none":
            return { type: "none" };
        case "internal":
            return asString(raw.to)
                ? { type: "internal", to: asString(raw.to)! }
                : undefined;
        case "external":
            return asString(raw.href)
                ? {
                    type: "external",
                    href: asString(raw.href)!,
                    newTab: raw.newTab !== false,
                }
                : undefined;
        case "category": {
            if (!asString(raw.category)) return undefined;
            const tags = normalizeCategoryTags(raw.tags);
            return {
                type: "category",
                category: asString(raw.category)!,
                ...(tags ? { tags } : {}),
            };
        }
        case "product":
            return asString(raw.category) && asString(raw.slug) && asString(raw.sku)
                ? {
                    type: "product",
                    category: asString(raw.category)!,
                    slug: asString(raw.slug)!,
                    sku: asString(raw.sku)!,
                }
                : undefined;
        case "custom":
            return asString(raw.handler)
                ? {
                    type: "custom",
                    handler: asString(raw.handler)!,
                    payload: isRecord(raw.payload) ? raw.payload : undefined,
                }
                : undefined;
        default:
            return undefined;
    }
};

const normalizeContent = (raw: unknown): PromoContent => {
    if (!isRecord(raw)) return {};
    const textPosition =
        raw.textPosition === "center" || raw.textPosition === "bottom"
            ? raw.textPosition
            : "top";
    return {
        firstText: normalizeText(raw.firstText),
        secondText: normalizeText(raw.secondText),
        thirdText: normalizeText(raw.thirdText),
        separation: raw.separation as PromoContent["separation"],
        textPosition,
        showActionButton: raw.showActionButton === true,
        actionButtonLabel: asString(raw.actionButtonLabel)?.trim(),
        legendText: asString(raw.legendText),
        textColor: asString(raw.textColor),
        htmlContent: asString(raw.htmlContent),
        htmlCss: asString(raw.htmlCss),
    };
};

export const normalizePromoItem = (
    raw: unknown,
    index: number
): PromoItem | null => {
    if (!isRecord(raw)) return null;
    const view: PromoView = raw.view === "horizontal" ? "horizontal" : "vertical";
    const action = normalizeAction(raw.action);
    const renderer = isRecord(raw.renderer) && asString(raw.renderer.id)
        ? {
            id: asString(raw.renderer.id)!,
            props: isRecord(raw.renderer.props) ? raw.renderer.props : undefined,
        }
        : undefined;

    return {
        id: asString(raw.id) ?? `promo-${index + 1}`,
        order: index,
        enabled: raw.enabled !== false,
        view,
        backgroundColor: asString(raw.backgroundColor),
        media: normalizeMediaWithLegacy(raw),
        overlay:
            typeof raw.overlay === "number"
                ? Math.min(100, Math.max(0, raw.overlay))
                : undefined,
        action: action ?? (raw.action === undefined ? undefined : { type: "none" }),
        renderer,
        content: normalizeContent(raw.content),
        schedule: isRecord(raw.schedule)
            ? {
                startsAt: asString(raw.schedule.startsAt),
                endsAt: asString(raw.schedule.endsAt),
            }
            : undefined,
    };
};

export const normalizePromosContent = (raw: unknown): PromosContent => {
    if (!Array.isArray(raw)) return [];
    return raw
        .map((item, index) => normalizePromoItem(item, index))
        .filter((item): item is PromoItem => item !== null)
        .filter((item) => item.enabled !== false);
};
