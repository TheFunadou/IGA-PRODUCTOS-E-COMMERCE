import { FaCirclePause, FaFire, FaTriangleExclamation } from "react-icons/fa6";
import type { PV3CardData, ProductVersionCardI, ProductVersionCardType } from "../ProductTypes";
import { useFavorite } from "../hooks/useProductFavorites";
import { useEffect, useMemo, useState } from "react";
import NotFoundSVG from "../../../assets/products/NotFound.svg";
import { formatPrice, makeSlug, setProductLinkDragData } from "../Helpers";
import { IoIosHeartEmpty, IoMdHeart } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { useThemeStore } from "../../../layouts/states/themeStore";
import clsx from "clsx";
import { useHandleShoppingCartV3 } from "../../shopping/hooks/handleShoppingCartV3";
import { useAuthStore } from "../../auth/states/authStore";
import { useTriggerAlert } from "../../alerts/states/TriggerAlert";
import { trackAddToCart } from "../../analytics/MetaEvents";

type Props = {
    data: PV3CardData;
    viewMode?: "grid" | "list";
    className?: string;
    imageLoading?: "lazy" | "eager";
};

const MAX_VISIBLE_TAGS = 4;

const ProductVersionCardV5 = ({ data, viewMode = "grid", className, imageLoading }: Props) => {
    const { theme } = useThemeStore();
    const { isAuth, authCustomer } = useAuthStore();
    const { showTriggerAlert } = useTriggerAlert();
    // Flujo V3 aislado (shopping-cart:load:v3) – V2 deprecado conservado para rollback
    const { updateQtyItem } = useHandleShoppingCartV3({
        isAuth,
        authCustomer: { uuid: authCustomer?.uuid || "" },
        showTriggerAlert(type, message, options) {
            showTriggerAlert(type, message, options)
        },
    });
    const [images, setImages] = useState<string[]>([]);
    const [unitPrice, setUnitPrice] = useState<string[]>([]);
    const [finalPriceFormatted, setFinalPriceFormatted] = useState<string[]>([]);
    const [favoriteBump, setFavoriteBump] = useState(0);
    const navigate = useNavigate();

    const isList = viewMode === "list";

    const product = data.product;
    const version = data.version;
    const category = makeSlug(product.category.name);
    const slug = makeSlug(product.product_name);
    const sku = version.sku.toLowerCase();

    // Tags ordenados por tier/index; solo lectura
    const sortedTags = useMemo(
        () =>
            [...(product.tags || [])].sort((a, b) =>
                a.tier === b.tier ? a.index - b.index : a.tier - b.tier
            ),
        [product.tags]
    );
    const visibleTags = sortedTags.slice(0, MAX_VISIBLE_TAGS);
    const extraTagsCount = sortedTags.length > MAX_VISIBLE_TAGS ? sortedTags.length - MAX_VISIBLE_TAGS : 0;

    /* Nombre del color de la versión actual (se omite si no existe o es "N/A") */
    const colorName = useMemo(() => {
        const name = version.color_name?.trim();
        return name && name.toUpperCase() !== "N/A" ? name : null;
    }, [version.color_name]);

    /* Objetos tipados que consumen useFavorite y los eventos de Meta */
    const favoriteItem: ProductVersionCardType = {
        product_name: product.product_name,
        subcategories: [],
        product_version: {
            sku: version.sku,
            unit_price: version.unit_price,
            unit_price_with_discount: version.final_price,
            color_line: version.color_line,
            color_name: version.color_name,
            color_code: version.color_code,
            stock: version.stock,
        },
        product_images: [],
        category: category,
        isOffer: version.offer.isOffer,
        discount: version.offer.discount,
        isFavorite: version.is_favorite,
    };

    const analyticsItem: ProductVersionCardI = {
        name: product.product_name,
        productUUID: product.uuid,
        category: { uuid: product.category.uuid, name: product.category.name },
        subcategories: [],
        sku: version.sku,
        color: {
            line: version.color_line,
            name: version.color_name,
            code: version.color_code,
        },
        unitPrice: version.unit_price,
        finalPrice: version.final_price,
        isFavorite: version.is_favorite,
        stock: version.stock,
        images: version.images.map((img) => ({ url: img.url, mainImage: img.isMain })),
        rating: version.rating,
        offer: {
            isOffer: version.offer.isOffer,
            discount: version.offer.discount ?? 0,
        },
        parents: version.parents.map((p) => ({ sku: p.sku, colorCode: p.color_code })),
    };

    const { isFavorite, toggleFavorite } = useFavorite({
        sku: version.sku,
        initialFavoriteState: version.is_favorite,
        item: favoriteItem,
    });

    useEffect(() => {
        let sortedImages = [...version.images]
            .sort((a, b) => (a.isMain === b.isMain ? 0 : a.isMain ? -1 : 1))
            .map((img) => img.url);
        if (sortedImages.length === 0) {
            sortedImages = [NotFoundSVG];
        }
        setImages(sortedImages);

        if (version.offer.isOffer && version.offer.discount) {
            setFinalPriceFormatted(formatPrice(version.final_price, "es-MX").split("."));
        }
        setUnitPrice(formatPrice(version.unit_price, "es-MX").split("."));
    }, [version]);

    if (!data) { return <div>Ocurrio un error inesperado</div>; };

    const isDark = theme !== "ligth";

    const detailUrl = `/tienda/${category}/${slug}/${sku}`;

    const handleColorClick = (e: React.MouseEvent, parentSku: string) => {
        e.stopPropagation();
        e.preventDefault();
        navigate(`/tienda/${category}/${slug}/${parentSku.toLowerCase()}`);
    };

    const isOutOfStock = version.stock <= 0;
    const isPaused = /PAUSED|PAUSADO/i.test(version.status ?? "");
    const isUnavailable = isPaused || isOutOfStock;

    const handleAddItem = () => {
        if (isUnavailable) return;
        trackAddToCart(analyticsItem, 1);
        updateQtyItem({
            isChecked: true,
            item: {
                productUUID: product.uuid,
                sku: version.sku
            },
            quantity: 1
        })
    };

    const handleSetBuyNow = () => {
        if (isUnavailable) return;
        navigate(`/pagar-ahora/${product.uuid}/${sku}?quantity=1`);
    };

    const sortedParents = [...(version.parents || [])].sort((a, b) => {
        if (a.sku.toLowerCase() === sku) return -1;
        if (b.sku.toLowerCase() === sku) return 1;
        return 0;
    });
    const parentsToShow = sortedParents.slice(0, 5);
    const extraParentsCount = sortedParents.length > 5 ? sortedParents.length - 5 : 0;

    const handleFavoriteBump = (e: React.MouseEvent) => {
        toggleFavorite(e);
        setFavoriteBump((n) => n + 1);
    };

    /* ── Imagen ──
       Mobile-lista: contenedor al 40% con la imagen centrada (justify/items-center);
       desktop conserva el tamaño fijo actual. */
    const imageBlock = (
        <div
            className={clsx(
                "relative z-[2] pointer-events-none overflow-hidden cursor-pointer",
                isList
                    ? "w-40/100 sm:w-44 shrink-0 aspect-square self-start rounded-l-2xl flex justify-center items-center"
                    : "w-full aspect-square rounded-t-2xl"
            )}
        >
            {/* Mobile version (single image) */}
            <img
                className="w-full h-full object-contain object-center transition-transform duration-500 group-hover/card:scale-105 block sm:hidden"
                src={images[0]}
                alt={product.product_name}
                loading={imageLoading}
                draggable={false}
            />

            {/* Desktop Version */}
            <div className="w-full h-full hidden sm:block">
                {images.length > 1 ? (
                    <Link
                        to={detailUrl}
                        tabIndex={-1}
                        aria-hidden="true"
                        draggable
                        onDragStart={(e) => setProductLinkDragData(e, detailUrl)}
                        className="hover-gallery w-full h-full pointer-events-auto"
                    >
                        {images.slice(0, 4).map((imgUrl, i) => (
                            <img
                                key={i}
                                src={imgUrl}
                                alt={`${product.product_name} - Imagen ${i + 1}`}
                                loading={imageLoading}
                                className="object-contain"
                                draggable={false}
                            />
                        ))}
                    </Link>
                ) : (
                    <img
                        className="w-full h-full object-contain object-center transition-transform duration-500 group-hover/card:scale-105"
                        src={images[0]}
                        alt={product.product_name}
                        loading={imageLoading}
                        draggable={false}
                    />
                )}
            </div>

            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />

            {/* SKU badge */}
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-sm text-white text-[10px] font-mono font-semibold shadow-md pointer-events-none">
                {version.sku}
            </span>

            {/* Fire badge */}
            {version.offer.isOffer && (
                <span className={clsx(
                    "absolute top-2 right-2 flex items-center gap-1 px-2 py-0.5 rounded-full text-white text-xs font-bold shadow-md backdrop-blur-sm",
                    version.offer.discount && version.offer.discount < 50 && "bg-error/90",
                    version.offer.discount && version.offer.discount >= 50 && version.offer.discount < 65 && "bg-success/90",
                    version.offer.discount && version.offer.discount >= 65 && "bg-primary/90"
                )}>
                    <FaFire />
                    <span>{version.offer.discount}% OFF</span>
                </span>
            )}

            {/* Favorite button (solo autenticados) */}
            {isAuth && (
                <button
                    type="button"
                    onClick={handleFavoriteBump}
                    aria-label={isFavorite ? "Desmarcar favorito" : "Marcar como favorito"}
                    className={clsx(
                        "pointer-events-auto absolute bottom-2 right-2 p-1.5 rounded-full backdrop-blur-sm transition-all duration-200 z-10",
                        "hover:scale-110 active:scale-95",
                        isDark ? "bg-black/40 hover:bg-black/60" : "bg-white/60 hover:bg-white/90"
                    )}
                >
                    <span key={favoriteBump} className={clsx("inline-flex", favoriteBump > 0 && "heart-pop")}>
                        {isFavorite
                            ? <IoMdHeart className="text-primary text-xl sm:text-2xl" />
                            : <IoIosHeartEmpty className="text-primary text-xl sm:text-2xl" />
                        }
                    </span>
                </button>
            )}
        </div>
    );

    /* ── Tags ──
       Mobile: todos los tags en línea (una sola fila) con scroll horizontal.
       Desktop: comportamiento actual (máx. 4 + contador "+N", altura fija). */
    const tagsBlock = (
        <>
            <div className="pointer-events-auto flex gap-1.5 mt-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:hidden">
                {sortedTags.map((tag) => (
                    <span
                        key={tag.id}
                        title={tag.name}
                        className={clsx(
                            "shrink-0 whitespace-nowrap px-1.5 py-0.5 rounded-full leading-none select-none cursor-default",
                            isList ? "text-sm" : "text-xs",
                            isDark
                                ? "bg-gray-700 text-gray-300"
                                : "bg-gray-100 text-gray-600 border border-gray-200/60"
                        )}
                    >
                        {tag.name}
                    </span>
                ))}
            </div>
            <div className="hidden sm:flex flex-wrap content-start gap-1 h-[34px] overflow-hidden">
                {visibleTags.map((tag) => (
                    <span
                        key={tag.id}
                        title={tag.name}
                        className={clsx(
                            "px-1.5 py-0.5 rounded-full line-clamp-1 text-[10px] leading-none select-none cursor-default",
                            isDark
                                ? "bg-gray-700 text-gray-300"
                                : "bg-gray-100 text-gray-600 border border-gray-200/60"
                        )}
                    >
                        {tag.name}
                    </span>
                ))}
                {extraTagsCount > 0 && (
                    <span
                        className={clsx(
                            "px-1.5 py-0.5 rounded-full text-[10px] leading-none select-none cursor-default",
                            isDark ? "bg-gray-800 text-gray-400" : "bg-gray-50 text-gray-400"
                        )}
                    >
                        +{extraTagsCount}
                    </span>
                )}
            </div>
        </>
    );

    /* ── Colores ──
       Mobile: todos los colores en línea con scroll horizontal (sin altura fija
       para que el anillo/scale del activo no quede recortado); en lista los
       círculos son más grandes y con más separación.
       Desktop: comportamiento actual (máx. 5 + "+N más..."). */
    const hasColors = version.parents && version.parents.length > 0;
    const colorsBlock = (
        <>
            {/* Wrapper scroll: sin padding propio para que el scroll no se vea afectado */}
            <div className="mt-1 py-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:hidden">
                {/* Fila interna w-max: el px-1 forma parte del contenido scrolleable,
                    así el padding se respeta a izquierda y derecha al hacer scroll */}
                <div className={clsx(
                    "flex items-center w-max px-1",
                    isList ? "gap-2.5" : "gap-1.5"
                )}>
                    {hasColors && sortedParents.map((parent) => (
                        <button
                            key={parent.sku}
                            type="button"
                            onClick={(e) => handleColorClick(e, parent.sku)}
                            className={clsx(
                                "pointer-events-auto shrink-0 rounded-full border border-base-300 shadow-sm transition-all hover:scale-110",
                                isList ? "w-6 h-6" : "w-4 h-4",
                                sku === parent.sku.toLowerCase() && "ring-1 ring-primary ring-offset-1 scale-110"
                            )}
                            style={{ backgroundColor: parent.color_code }}
                            title={parent.sku}
                        />
                    ))}
                </div>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 mt-1 h-[16px]">
                {hasColors && (
                    <>
                        {parentsToShow.map((parent) => (
                            <button
                                key={parent.sku}
                                type="button"
                                onClick={(e) => handleColorClick(e, parent.sku)}
                                className={clsx(
                                    "pointer-events-auto w-4 h-4 rounded-full border border-base-300 shadow-sm transition-all hover:scale-110",
                                    sku === parent.sku.toLowerCase() && "ring-1 ring-primary ring-offset-1 scale-110"
                                )}
                                style={{ backgroundColor: parent.color_code }}
                                title={parent.sku}
                            />
                        ))}
                        {extraParentsCount > 0 && (
                            <span
                                className="pointer-events-auto text-[10px] sm:text-xs text-primary underline underline-offset-2 cursor-pointer ml-1 hover:opacity-70"
                                onClick={(e) => { e.stopPropagation(); navigate(detailUrl); }}
                            >
                                + {extraParentsCount} más...
                            </span>
                        )}
                    </>
                )}
            </div>
        </>
    );

    /* ── Precio (tamaño aumentado en mobile; desktop sin cambios) ── */
    const priceBlock = (
        <div className="flex items-center">
            {version.offer.isOffer ? (
                <div className="flex items-center gap-2 flex-wrap">
                    <span className={clsx(
                        "inline-flex items-baseline gap-0.5 font-extrabold text-white rounded-lg px-1.5 py-0.5 leading-none text-base sm:text-base",
                        version.offer.discount && version.offer.discount < 50 && "bg-error",
                        version.offer.discount && version.offer.discount >= 50 && version.offer.discount < 65 && "bg-success",
                        version.offer.discount && version.offer.discount >= 65 && "bg-primary"
                    )}>
                        ${finalPriceFormatted[0]}
                        <span className="text-xs sm:text-xs">.{finalPriceFormatted[1] || '00'}</span>
                    </span>
                    <span className={clsx(
                        "line-through text-xs sm:text-xs leading-none",
                        isDark ? "text-gray-500" : "text-gray-400"
                    )}>
                        ${unitPrice[0]}.{unitPrice[1] || '00'}
                    </span>
                </div>
            ) : (
                <p className={clsx(
                    "font-extrabold leading-none text-lg sm:text-lg",
                    isDark ? "text-white" : "text-gray-900"
                )}>
                    ${unitPrice[0]}<span className="text-sm sm:text-sm font-semibold">.{unitPrice[1] || '00'}</span>
                </p>
            )}
        </div>
    );

    /* ── Disponibilidad (solo status DISPONIBLE y disponible) ── */
    const isDisponible = !isUnavailable && /DISPONIBLE/i.test(version.status ?? "");
    const statusBlock = (
        <div className="flex items-center h-[9px] sm:h-[10px]">
            {isDisponible && (
                <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-success shrink-0" />
                    <span className="text-[9px] sm:text-[10px] font-bold text-success uppercase tracking-wide leading-none">
                        Disponible
                    </span>
                </div>
            )}
        </div>
    );

    /* ── Color actual (solo mobile, bajo el status de disponibilidad) ── */
    const colorNameBlock = colorName && (
        <span className="sm:hidden text-xs text-base-content/60 leading-none">
            Color: <span className="font-medium text-base-content/80">{colorName}</span>
        </span>
    );

    /* ── Acciones ──
       "Comprar ahora" oculto (flujo conservado, no eliminado);
       "Agregar al carrito" a todo el ancho con texto explícito (mobile y web). */
    const actionsBlock = isUnavailable ? (
        <div className="w-full pt-1 pb-1">
            <span className={clsx(
                "w-full inline-flex items-center justify-center gap-2 h-9 sm:h-10 rounded-xl font-bold text-xs sm:text-sm border",
                isPaused
                    ? "bg-warning/15 text-warning border-warning/25"
                    : "bg-error/15 text-error border-error/25"
            )}>
                {isPaused ? <FaCirclePause className="shrink-0" /> : <FaTriangleExclamation className="shrink-0" />}
                {isPaused ? "Pausado" : "AGOTADO"}
            </span>
        </div>
    ) : (
        <div className="flex gap-2 items-stretch pt-1 pb-1 w-full">
            {/* Buy now (oculto por decisión de diseño; flujo conservado) */}
            <div className={clsx("hidden", !isList && "flex-1")}>
                <button
                    type="button"
                    onClick={() => { handleSetBuyNow() }}
                    aria-label="Comprar ahora"
                    className={clsx(
                        "pointer-events-auto group/btn h-9 sm:h-10 rounded-xl font-bold tracking-wide transition-all duration-300 active:scale-[0.97]",
                        "inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm w-full",
                        "shadow-sm hover:shadow-md",
                        "text-white bg-blue-950 hover:bg-blue-900",
                        isList ? "px-5" : "px-3"
                    )}
                >
                    <span className="hidden sm:inline">Comprar ahora</span>
                    <span className="sm:hidden">Comprar</span>
                </button>
            </div>

            {/* Add to cart (ancho completo, texto explícito) */}
            <div className="w-full">
                <button
                    type="button"
                    onClick={() => handleAddItem()}
                    aria-label="Agregar al carrito"
                    className={clsx(
                        "pointer-events-auto group/cart h-9 sm:h-10 w-full rounded-xl font-bold tracking-wide",
                        "inline-flex items-center justify-center text-xs sm:text-sm",
                        "shadow-sm active:scale-[0.97] transition-all duration-300",
                        "bg-yellow-300 text-black hover:bg-yellow-600 hover:shadow-md"
                    )}
                >
                    Agregar al carrito
                </button>
            </div>
        </div>
    );

    /* ── Contenido ──
       Mobile: px reducido (px-1) y, en modo lista, la columna toma el 60%
       del contenedor junto al 40% de la imagen (40+60=100, sin excedente). */
    const contentBlock = (
        <div className={clsx(
            "relative z-[2] pointer-events-none flex flex-col gap-1.5 px-1 py-2.5 sm:px-3 min-w-0",
            isList && "w-60/100 sm:w-auto sm:flex-1"
        )}>
            {/* Product name */}
            <span
                className={clsx(
                    "font-bold line-clamp-2 text-left leading-tight transition-colors duration-200 w-fit max-w-full sm:text-sm",
                    isList ? "text-sm h-[35px]" : "text-xs h-[30px]",
                    "group-hover/card:text-primary group-hover/card:underline underline-offset-2 sm:h-[35px]",
                    isDark ? "text-white" : "text-gray-900"
                )}
            >
                {product.product_name.toUpperCase()}
            </span>

            {/* Categoría (solo mobile en lista) */}
            {isList && (
                <span className="sm:hidden w-fit inline-flex items-center max-w-full truncate px-2 py-0.5 rounded-full bg-primary/30 text-primary text-xs font-semibold">
                    {product.category.name}
                </span>
            )}

            {/* {ratingBlock} */}
            {tagsBlock}
            {/* En grid, el nombre del color va justo arriba de la lista de colores */}
            {!isList && colorNameBlock}
            {!isList && colorsBlock}

            <div className={clsx("mt-auto pt-1", !isList && "flex items-center")}>
                {priceBlock}
            </div>

            {statusBlock}
            {/* En lista, el nombre del color queda bajo el status de disponibilidad */}
            {isList && colorNameBlock}

            {isList && colorsBlock}

            {actionsBlock}
        </div>
    );

    return (
        <div className={clsx(
            "group/card relative border transition-all duration-300",
            isList ? "flex flex-row rounded-2xl" : "flex flex-col rounded-2xl w-full h-auto",
            "hover:shadow-xl",
            isList ? "hover:-translate-y-0.5" : "hover:-translate-y-1",
            !isDark
                ? "bg-white border-gray-200 shadow-md shadow-gray-200/60"
                : "bg-gray-900 border-gray-700 shadow-md shadow-black/30",
            className
        )}>
            <Link
                to={detailUrl}
                aria-label={`Ver detalles de ${product.product_name}`}
                draggable
                onDragStart={(e) => setProductLinkDragData(e, detailUrl)}
                className="absolute inset-0 z-[1] rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
            />
            {imageBlock}
            {contentBlock}
        </div>
    );
};

export default ProductVersionCardV5;
