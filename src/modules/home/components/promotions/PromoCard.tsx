import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import type {
    PromoAction,
    PromoItem,
    PromoRendererRegistry,
    PromoText,
    PromoTextPosition,
} from "./promotions.types";
import {
    PROMO_ALIGN_CLASS,
    PROMO_CARD_BASE,
    PROMO_FOCUS,
    PROMO_GAP_PX,
    PROMO_SIZE_CLASS,
    PROMO_VIEW_CLASS,
    PROMO_WEIGHT_CLASS,
} from "./promotions.tokens";
import { PromoVideo } from "./PromoVideo";
import { PromoHtml } from "./PromoHtml";
import type { PromoActionHandler } from "./promotions.types";

type PromoCardProps = {
    item: PromoItem;
    renderers?: PromoRendererRegistry;
    actionHandlers?: Record<string, PromoActionHandler>;
    onAction?: (item: PromoItem, action: PromoAction) => void;
};

const hexToRgb = (hex: string) => {
    const clean = hex.replace("#", "");
    const normalized =
        clean.length === 3
            ? clean
                .split("")
                .map((char) => char + char)
                .join("")
            : clean.slice(0, 6);
    const value = Number.parseInt(normalized, 16);
    if (Number.isNaN(value)) return null;
    return {
        r: (value >> 16) & 255,
        g: (value >> 8) & 255,
        b: value & 255,
    };
};

/** Texto blanco o tinta según el fondo, para que la tarjeta no pierda contraste. */
const readableTextColor = (background?: string) => {
    if (!background) return "#FFFFFF";
    const rgb = hexToRgb(background);
    if (!rgb) return "#FFFFFF";
    const luminance =
        (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
    return luminance > 0.62 ? "#111827" : "#FFFFFF";
};

const textStyle = (text: PromoText, color: string): CSSProperties => ({
    color: text.color ?? color,
    ...(text.maxLines
        ? {
            display: "-webkit-box",
            WebkitLineClamp: text.maxLines,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
        }
        : {}),
});

const textClassName = (text: PromoText) =>
    clsx(
        PROMO_SIZE_CLASS[text.size ?? "base"],
        PROMO_WEIGHT_CLASS[text.style ?? "normal"],
        PROMO_ALIGN_CLASS[text.textAlignment ?? "left"],
        text.italic && "italic",
        "text-balance"
    );

const PromoTextBlock = ({
    text,
    color,
    className,
}: {
    text?: PromoText;
    color: string;
    className?: string;
}) => {
    if (!text?.text) return null;
    return (
        <p className={clsx(textClassName(text), className)} style={textStyle(text, color)}>
            {text.text}
        </p>
    );
};

const ACTION_LAYER_CLASS = clsx(
    "absolute inset-0 z-20 rounded-2xl hover:bg-white/5",
    PROMO_FOCUS
);

const CTA_CLASS = clsx(
    "pointer-events-auto inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold backdrop-blur-sm transition hover:bg-white/25",
    PROMO_FOCUS
);

const TEXT_POSITION_JUSTIFY: Record<PromoTextPosition, string> = {
    top: "justify-start",
    center: "justify-center",
    bottom: "justify-end",
};

/**
 * La leyenda siempre vive al pie, así que cada posición necesita su propio
 * scrim: arriba para el título, centro para el bloque y abajo para la leyenda.
 */
const overlayBackground = (overlay: number, position: PromoTextPosition) => {
    const strength = overlay / 100;
    if (position === "center") {
        return `linear-gradient(to bottom, rgba(0,0,0,${strength * 0.9}) 0%, rgba(0,0,0,${strength * 0.45}) 45%, rgba(0,0,0,${strength * 0.85}) 100%)`;
    }
    if (position === "bottom") {
        return `linear-gradient(to top, rgba(0,0,0,${strength}) 0%, rgba(0,0,0,0) 72%)`;
    }
    return `linear-gradient(to bottom, rgba(0,0,0,${strength}) 0%, rgba(0,0,0,0) 62%), linear-gradient(to top, rgba(0,0,0,${strength * 0.8}) 0%, rgba(0,0,0,0) 30%)`;
};

export const PromoCard = ({
    item,
    renderers,
    actionHandlers,
    onAction,
}: PromoCardProps) => {
    const { content, media, action } = item;
    const baseColor = content.textColor ?? readableTextColor(item.backgroundColor);
    const gap = PROMO_GAP_PX[content.separation ?? "base"];
    const textPosition = content.textPosition ?? "top";
    const hasVideo = media?.kind === "video";
    const hasMedia = Boolean(media);
    const Renderer = item.renderer ? renderers?.[item.renderer.id] : undefined;
    const actionButtonLabel =
        content.actionButtonLabel?.trim() || "Ver más";
    // El botón solo aplica a tarjetas de texto: los bloques especiales y el
    // HTML conservan su propio diseño y siguen siendo clicables completos.
    const ctaEligible =
        content.showActionButton === true &&
        !Renderer &&
        !content.htmlContent;

    const actionLabel =
        content.firstText?.text ??
        content.secondText?.text ??
        content.legendText ??
        "Ver promoción";

    const fireAction = () => {
        if (action && onAction) onAction(item, action);
    };

    const renderAction = (
        className: string,
        label: string,
        children?: ReactNode,
        style?: CSSProperties
    ) => {
        if (!action || action.type === "none") return null;

        if (action.type === "internal") {
            return (
                <Link
                    to={action.to}
                    onClick={fireAction}
                    aria-label={label}
                    className={className}
                    style={style}
                >
                    {children}
                </Link>
            );
        }

        if (action.type === "category") {
            const params = new URLSearchParams({ category: action.category });
            if (action.tags?.length) params.set("tags", action.tags.join(","));
            const to = `/?${params.toString()}`;
            return (
                <Link
                    to={to}
                    onClick={fireAction}
                    aria-label={label}
                    className={className}
                    style={style}
                >
                    {children}
                </Link>
            );
        }

        if (action.type === "product") {
            const to = `/tienda/${encodeURIComponent(
                action.category
            )}/${encodeURIComponent(action.slug)}/${encodeURIComponent(
                action.sku
            )}`;
            return (
                <Link
                    to={to}
                    onClick={fireAction}
                    aria-label={label}
                    className={className}
                    style={style}
                >
                    {children}
                </Link>
            );
        }

        if (action.type === "external") {
            return (
                <a
                    href={action.href}
                    target={action.newTab === false ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    onClick={fireAction}
                    aria-label={label}
                    className={className}
                    style={style}
                >
                    {children}
                </a>
            );
        }

        const handler = actionHandlers?.[action.handler];
        if (!handler) {
            if (import.meta.env.DEV) {
                console.warn(
                    `[promociones] No hay handler registrado para "${action.handler}".`
                );
            }
            return null;
        }

        return (
            <button
                type="button"
                onClick={() => {
                    handler(action.payload);
                    fireAction();
                }}
                aria-label={label}
                className={className}
                style={style}
            >
                {children}
            </button>
        );
    };

    // Con botón visible, el botón es el único elemento interactivo y el resto
    // de la tarjeta deja de ser clicable. Sin botón, toda la tarjeta navega.
    const ctaElement = ctaEligible
        ? renderAction(
              CTA_CLASS,
              actionButtonLabel,
              <>
                  {actionButtonLabel}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </>,
              {
                  color: baseColor,
                  borderColor: baseColor,
                  backgroundColor: "rgba(255,255,255,0.16)",
              }
          )
        : null;
    const showCta = Boolean(ctaElement);
    const fullCardAction = showCta
        ? null
        : renderAction(ACTION_LAYER_CLASS, actionLabel);

    return (
        <article
            data-promo-id={item.id}
            className={clsx(
                PROMO_CARD_BASE,
                PROMO_VIEW_CLASS[item.view],
                "motion-safe:hover:-translate-y-0.5 hover:shadow-md"
            )}
            style={{ backgroundColor: item.backgroundColor }}
        >
            {media?.kind === "image" ? (
                <img
                    src={media.src}
                    alt={media.alt ?? ""}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                    style={
                        media.focalPoint
                            ? {
                                objectPosition: `${media.focalPoint.x * 100}% ${
                                    media.focalPoint.y * 100
                                }%`,
                            }
                            : undefined
                    }
                />
            ) : null}

            {media?.kind === "video" ? (
                <PromoVideo itemId={item.id} media={media} />
            ) : null}

            {hasMedia ? (
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-[5]"
                    style={{
                        background: overlayBackground(
                            item.overlay ?? 55,
                            textPosition
                        ),
                    }}
                />
            ) : null}

            {Renderer && item.renderer ? (
                <Renderer item={item} props={item.renderer.props} />
            ) : content.htmlContent ? (
                <PromoHtml html={content.htmlContent} css={content.htmlCss} />
            ) : (
                <div
                    className={clsx(
                        "pointer-events-none relative z-10 flex h-full flex-col",
                        hasVideo ? "p-3 pb-12" : "p-3"
                    )}
                >
                    <div
                        className={clsx(
                            "flex flex-1 flex-col",
                            TEXT_POSITION_JUSTIFY[textPosition]
                        )}
                        style={{ rowGap: gap }}
                    >
                        <PromoTextBlock text={content.firstText} color={baseColor} />
                        <PromoTextBlock text={content.secondText} color={baseColor} />
                        <PromoTextBlock text={content.thirdText} color={baseColor} />
                    </div>

                    {showCta || content.legendText ? (
                        <div className="mt-3 flex flex-col items-start gap-2">
                            {ctaElement}
                            {content.legendText ? (
                                <p
                                    className="text-xs font-light leading-snug opacity-80"
                                    style={{ color: baseColor }}
                                >
                                    {content.legendText}
                                </p>
                            ) : null}
                        </div>
                    ) : null}
                </div>
            )}

            {fullCardAction}
        </article>
    );
};
