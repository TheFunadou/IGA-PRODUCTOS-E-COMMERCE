import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigationType, useSearchParams } from "react-router-dom";
import { useShopNavigation } from "../../hooks/useShopNavigation";
import { useShopFilters } from "../../hooks/useShopFilters";
import { useShopProducts } from "../../hooks/useShopProducts";
import { useFetchPublicCategoryTags } from "../../../products/hooks/useFetchProductVersionCards";
import type { PublicCategoryTagItem, PV3SortField } from "../../../products/ProductTypes";
import ShopSidebar from "../../components/ShopSidebar";
import ShopMobileFilters from "../../components/ShopMobileFilters";
import ShopAppliedFilters, { type AppliedFilterKey } from "../../components/ShopAppliedFilters";
import ShopToolbar, { SHOP_SORT_FIELDS } from "../../components/ShopToolbar";
import ShopProductGrid from "../../components/ShopProductGrid";
import ShopEmptyState from "../../components/ShopEmptyState";
import ShopBackToTop from "../../components/ShopBackToTop";
import { scrollToTienda } from "../../utils/scrollToTienda";
import { findCategoryByParam } from "../../utils/categoryMatch";
import {
    clearShopScroll,
    peekShopScroll,
    rememberShopScroll,
    scrollToYWithRetry,
} from "../../utils/shopScrollMemory";
import { useShopExternalTagsStore } from "../../states/shopExternalTagsStore";
import { useCartTagStore } from "../../../shopping/stores/cartTagStore";
import PaginationComponent from "../../../../global/components/PaginationComponent";
import { useAuthStore } from "../../../auth/states/authStore";
import { FaBoxOpen } from "react-icons/fa";
import { useThemeStore } from "../../../../layouts/states/themeStore";
import clsx from "clsx";

const VIEW_MODE_KEY = "shop:viewMode:v1";
type ViewMode = "grid" | "list";

function loadViewMode(): ViewMode {
    try {
        const stored = localStorage.getItem(VIEW_MODE_KEY);
        if (stored === "grid" || stored === "list") return stored;
    } catch {
        // localStorage no disponible (modo privado): se usa el valor por defecto
    }
    // Default según viewport: lista en mobile (< sm), grid en desktop
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches) {
        return "list";
    }
    return "grid";
}

function saveViewMode(mode: ViewMode) {
    try {
        localStorage.setItem(VIEW_MODE_KEY, mode);
    } catch {
        // localStorage no disponible: la preferencia no se persiste
    }
}

export const ShopV3 = () => {
    const [viewMode, setViewMode] = useState<ViewMode>(loadViewMode);
    const [showMobileFilters, setShowMobileFilters] = useState(false);

    const backToTopSentinelRef = useRef<HTMLDivElement | null>(null);

    const { isAuth } = useAuthStore();
    const { theme } = useThemeStore();

    /* ── Memoria de scroll: se restaura al volver al Home ── */
    const location = useLocation();
    const navigationType = useNavigationType();
    const explicitRestoreRequested = Boolean(
        (location.state as { restoreShopScroll?: boolean } | null)?.restoreShopScroll
    );
    const wantsShopScrollRestore = useRef(
        navigationType === "POP" || explicitRestoreRequested
    );
    const wantsSectionFallback = useRef(explicitRestoreRequested);
    const pendingRestoreRef = useRef<number | "section" | null>(null);
    const restoreConsumedRef = useRef(false);
    const restoreStartedRef = useRef(false);
    const cancelScrollRestoreRef = useRef<(() => void) | null>(null);

    const navigation = useShopNavigation();
    const filters = useShopFilters();
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryParam = searchParams.get("category");
    const tagsParam = searchParams.get("tags");
    /** Tags que llegaron en el enlace del banner y esperan a que cargue la categoría. */
    const requestedTagsRef = useRef<string[] | null>(null);
    /** Categoría a la que pertenecen esos tags para no aplicarlos a la anterior. */
    const requestedCategoryRef = useRef<string | null>(null);

    /* ── Etiquetas de la categoría seleccionada ── */
    const { data: publicTags, isLoading: tagsLoading } = useFetchPublicCategoryTags(
        navigation.selectedCategory?.uuid
    );

    const categoryTags = useMemo<PublicCategoryTagItem[]>(() => {
        if (!publicTags?.data || !navigation.selectedCategory) return [];
        // La consulta ya filtra por categoría: viene un único grupo.
        return publicTags.data[0]?.tags ?? [];
    }, [publicTags, navigation.selectedCategory]);

    const tagsByTier = useMemo<[number, PublicCategoryTagItem[]][]>(() => {
        const tiers = new Map<number, PublicCategoryTagItem[]>();
        for (const tag of categoryTags) {
            const existing = tiers.get(tag.tier);
            if (existing) existing.push(tag);
            else tiers.set(tag.tier, [tag]);
        }
        return Array.from(tiers.entries()).sort((a, b) => a[0] - b[0]);
    }, [categoryTags]);

    const pendingTagNames = useMemo(() => {
        const map = new Map(categoryTags.map((t) => [t.id, t.name]));
        return filters.pendingTagIds.map((id) => ({ id, name: map.get(id) ?? id }));
    }, [filters.pendingTagIds, categoryTags]);

    /* ── Órdenes activos (para badges) ── */
    const activeSorts = useMemo(
        () =>
            SHOP_SORT_FIELDS.filter((f) => filters.sorts[f.field]).map((f) => ({
                field: f.field,
                dir: filters.sorts[f.field]!,
                label: `${f.label}: ${filters.sorts[f.field] === "asc" ? f.ascLabel : f.descLabel}`,
            })),
        [filters.sorts]
    );

    /* AND entre tiers, OR dentro del mismo tier */
    const tagGroups = useMemo(() => {
        if (filters.debouncedTagIds.length === 0) return [];
        return tagsByTier
            .filter(([, tags]) => tags.some((t) => filters.debouncedTagIds.includes(t.id)))
            .map(([tier, tags]) => ({
                tier,
                tagIds: tags.filter((t) => filters.debouncedTagIds.includes(t.id)).map((t) => t.id),
            }));
    }, [filters.debouncedTagIds, tagsByTier]);

    /* ── Productos ── */
    const products = useShopProducts({
        currentPage: navigation.currentPage,
        sort: filters.sorts,
        favoriteCheck: filters.favoriteCheck,
        offerCheck: filters.offerCheck,
        stockCheck: filters.stockCheck,
        ratingFilter: filters.ratingFilter,
        colorLineFilter: filters.colorLineFilter,
        skuFilter: filters.skuFilter,
        priceRange: filters.priceRange,
        selectedCategory: navigation.selectedCategory,
        tagGroups,
        tagNameFilter: filters.tagNameFilter,
        // Evita lanzar una consulta sin tags mientras se restauran los tags de la categoría.
        enabled: filters.pendingTagIds.length === 0 || !tagsLoading,
    });

    /* ── Handlers ── */
    const handlePageChange = (page: number) => {
        navigation.setPage(page);
    };

    const handleSelectCategory = (category: { uuid: string; name: string }) => {
        // La elección manual descarta cualquier restauración de scroll pendiente.
        pendingRestoreRef.current = null;
        restoreStartedRef.current = true;
        cancelScrollRestoreRef.current?.();
        cancelScrollRestoreRef.current = null;

        navigation.selectCategory(category);
        filters.clearTags();
        scrollToTienda();
    };

    const handleClearSelection = () => {
        navigation.clearSelection();
        filters.clearTags();
    };

    const handleRemoveFilter = (key: AppliedFilterKey) => {
        filters.removeFilter(key);
        if (navigation.currentPage !== 1) navigation.setPage(1);
    };

    const handleRemoveSort = (field: PV3SortField) => {
        filters.setSortDirection(field, undefined);
    };

    const handleRemoveTag = (tagId: string) => {
        filters.toggleTag(tagId);
    };

    const handleClearAll = () => {
        filters.resetFilters();
        if (navigation.currentPage !== 1) navigation.setPage(1);
    };

    const handleToggleView = (mode: ViewMode) => {
        setViewMode(mode);
        saveViewMode(mode);
    };

    /* Reset de página al cambiar filtros (no en el montaje: así se conserva la
       página restaurada). Se compara una firma en ref para ser inmune al doble
       efecto de StrictMode. */
    const filterSignature = [
        JSON.stringify(filters.sorts),
        filters.favoriteCheck,
        filters.offerCheck,
        filters.stockCheck,
        filters.ratingFilter ?? "",
        filters.colorLineFilter ?? "",
        JSON.stringify(filters.skuFilter ?? []),
        JSON.stringify(filters.priceRange ?? null),
        JSON.stringify(filters.debouncedTagIds),
        JSON.stringify(filters.tagNameFilter),
    ].join("|");
    const lastFilterSignatureRef = useRef(filterSignature);

    useEffect(() => {
        if (filterSignature === lastFilterSignatureRef.current) return;
        lastFilterSignatureRef.current = filterSignature;
        if (navigation.currentPage !== 1) navigation.setPage(1);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filterSignature, navigation.currentPage, navigation.setPage]);

    /* ── Guardar la posición de scroll al salir del Home ── */
    const lastScrollYRef = useRef(0);
    useEffect(() => {
        const trackScroll = () => {
            lastScrollYRef.current = window.scrollY;
        };
        trackScroll();

        const handlePageHide = () => rememberShopScroll(lastScrollYRef.current);

        window.addEventListener("scroll", trackScroll, { passive: true });
        window.addEventListener("pagehide", handlePageHide);
        return () => {
            window.removeEventListener("scroll", trackScroll);
            window.removeEventListener("pagehide", handlePageHide);
            // Se usa el último valor observado, no window.scrollY: ScrollToTop
            // puede haber movido la ventana en el mismo commit de navegación.
            rememberShopScroll(lastScrollYRef.current);
        };
    }, []);

    /* Decidir una sola vez al montar si hay que restaurar el scroll. */
    useEffect(() => {
        if (restoreConsumedRef.current) return;
        restoreConsumedRef.current = true;
        if (!wantsShopScrollRestore.current) return;

        const y = peekShopScroll();
        if (y !== null) pendingRestoreRef.current = y;
        else if (wantsSectionFallback.current) pendingRestoreRef.current = "section";
    }, []);

    /* Restaurar cuando el layout ya tiene su altura definitiva. */
    useEffect(() => {
        const pending = pendingRestoreRef.current;
        if (pending === null || restoreStartedRef.current) return;
        if (navigation.categoriesLoading || tagsLoading) return;
        if (products.isLoading) return;
        if (!products.data && !products.error) return;

        restoreStartedRef.current = true;
        cancelScrollRestoreRef.current?.();
        cancelScrollRestoreRef.current = null;

        if (pending === "section") {
            scrollToTienda();
            return;
        }
        cancelScrollRestoreRef.current = scrollToYWithRetry(pending);
    }, [
        navigation.categoriesLoading,
        tagsLoading,
        products.isLoading,
        products.data,
        products.error,
    ]);

    /* ── Filtro por nombres de tag solicitado desde fuera (MoreAbout) ──
       Reset total (filtros + categoría), aplica los nombres y hace scroll a la tienda */
    const pendingExternalTags = useShopExternalTagsStore((s) => s.pendingTagNames);
    const consumeTagRequest = useShopExternalTagsStore((s) => s.consumeTagRequest);

    useEffect(() => {
        if (!pendingExternalTags || pendingExternalTags.length === 0) return;
        pendingRestoreRef.current = null;
        restoreStartedRef.current = true;
        cancelScrollRestoreRef.current?.();
        cancelScrollRestoreRef.current = null;
        clearShopScroll();
        navigation.clearSelection();
        filters.resetFilters();
        filters.applyTagNames(pendingExternalTags);
        consumeTagRequest();
        scrollToTienda();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pendingExternalTags]);

    /* Consumir tag pendiente al desmontar para evitar scroll inesperado en el siguiente montaje */
    useEffect(() => {
        return () => { consumeTagRequest(); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    /* Scroll a #tienda cuando termina el debounce de etiquetas (no en el montaje). */
    const lastTagScrollSignatureRef = useRef(JSON.stringify(filters.debouncedTagIds));
    useEffect(() => {
        const signature = JSON.stringify(filters.debouncedTagIds);
        if (signature === lastTagScrollSignatureRef.current) return;
        lastTagScrollSignatureRef.current = signature;
        if (filters.debouncedTagIds.length === 0) return;
        cancelScrollRestoreRef.current?.();
        cancelScrollRestoreRef.current = null;
        scrollToTienda();
    }, [filters.debouncedTagIds]);

    /* ── Categoría solicitada desde fuera (nav/carrito/breadcrumb/banner → ?category=...&tags=...) ──
       Acepta uuid, nombre o slug. Si es la misma categoría, conserva la página
       pero reemplaza los filtros por los del enlace. Los tags se aplican cuando
       la categoría termina de cargar sus etiquetas. */
    useEffect(() => {
        if (!categoryParam) return;
        if (!navigation.categories || navigation.categories.length === 0) return;

        const tags = (tagsParam ?? "")
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
            .slice(0, 8);

        const category = findCategoryByParam(categoryParam, navigation.categories);
        setSearchParams({}, { replace: true });

        requestedTagsRef.current = null;
        requestedCategoryRef.current = null;
        if (!category) return;
        if (tags.length > 0) {
            requestedTagsRef.current = tags;
            requestedCategoryRef.current = category.uuid;
        }

        // Se descarta el scroll pendiente y se empieza de cero.
        pendingRestoreRef.current = null;
        restoreStartedRef.current = true;
        cancelScrollRestoreRef.current?.();
        cancelScrollRestoreRef.current = null;
        clearShopScroll();

        const sameCategory = navigation.selectedCategory?.uuid === category.uuid;
        if (sameCategory && tags.length === 0) {
            scrollToTienda();
            return;
        }
        filters.resetFilters();
        if (!sameCategory) {
            navigation.selectCategory(category);
        }
        scrollToTienda();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [categoryParam, tagsParam, navigation.categories]);

    /* Aplica los tags del enlace cuando ya se conocen los tags de la categoría. */
    useEffect(() => {
        const requested = requestedTagsRef.current;
        const requestedCategory = requestedCategoryRef.current;
        if (!requested || !requestedCategory) return;
        if (!navigation.selectedCategory || tagsLoading) return;
        if (navigation.selectedCategory.uuid !== requestedCategory) return;
        const validTags = new Set(categoryTags.map((tag) => tag.id));
        filters.replaceTags(requested.filter((id) => validTags.has(id)));
        requestedTagsRef.current = null;
        requestedCategoryRef.current = null;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        categoryTags,
        tagsLoading,
        navigation.selectedCategory,
        filters.replaceTags,
    ]);

    /* ── Poda de datos persistidos que ya no existen ── */
    useEffect(() => {
        if (!navigation.selectedCategory || navigation.categoriesLoading) return;
        if (!navigation.categories) return;

        const exists = navigation.categories.some(
            (category) => category.uuid === navigation.selectedCategory?.uuid
        );
        if (!exists) {
            navigation.clearSelection();
            filters.clearTags();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [navigation.selectedCategory, navigation.categories, navigation.categoriesLoading]);

    useEffect(() => {
        if (!navigation.selectedCategory || tagsLoading) return;

        const validTagIds = new Set(categoryTags.map((tag) => tag.id));
        const nextTagIds = filters.pendingTagIds.filter((id) => validTagIds.has(id));
        if (nextTagIds.length !== filters.pendingTagIds.length) {
            filters.replaceTags(nextTagIds);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [navigation.selectedCategory, tagsLoading, categoryTags, filters.pendingTagIds]);

    /* ── Track tag names for cart recommendations ── */
    const addCartTags = useCartTagStore((s) => s.addTags);

    useEffect(() => {
        if (filters.debouncedTagIds.length === 0 || categoryTags.length === 0) return;
        const tagNameMap = new Map(categoryTags.map((t) => [t.id, t.name]));
        const names = filters.debouncedTagIds
            .map((id) => tagNameMap.get(id))
            .filter((n): n is string => !!n);
        if (names.length > 0) addCartTags(names);
    }, [filters.debouncedTagIds, categoryTags, addCartTags]);

    const sidebarCommonProps = {
        categories: navigation.categories,
        categoriesLoading: navigation.categoriesLoading,
        categoriesError: navigation.categoriesError,
        refetchCategories: navigation.refetchCategories,
        selectedCategory: navigation.selectedCategory,
        onSelectCategory: handleSelectCategory,
        onClearSelection: handleClearSelection,

        tagsByTier,
        tagsLoading,
        pendingTagIds: filters.pendingTagIds,
        onToggleTag: filters.toggleTag,

        isAuth,
        favoriteCheck: filters.favoriteCheck,
        onSetFavoriteCheck: filters.setFavoriteFilter,
        offerCheck: filters.offerCheck,
        onSetOfferCheck: filters.setOfferFilter,
        stockCheck: filters.stockCheck,
        onSetStockCheck: filters.setStockFilter,
        ratingFilter: filters.ratingFilter,
        onSetRatingFilter: filters.setRating,
        colorLineFilter: filters.colorLineFilter,
        onSetColorLine: filters.setColorLine,
        skuFilter: filters.skuFilter,
        onSetSkuFilter: filters.setSkuFilter,
        localPriceRange: filters.localPriceRange,
        setLocalPriceRange: filters.setLocalPriceRange,
        onApplyPriceRange: filters.applyPriceRange,
        priceRange: filters.priceRange,
        onClearPriceRange: filters.clearPriceRange,

        activeFilterCount: filters.activeFilterCount,
    };

    /* Props compartidas de filtros aplicados: web (dentro del toolbar) y
       mobile (<lg, sección propia debajo del toolbar con chips compactos) */
    const appliedFiltersProps = {
        favoriteCheck: filters.favoriteCheck,
        offerCheck: filters.offerCheck,
        stockCheck: filters.stockCheck,
        ratingFilter: filters.ratingFilter,
        colorLineFilter: filters.colorLineFilter,
        priceRange: filters.priceRange,
        skuFilter: filters.skuFilter,
        activeSorts,
        pendingTagNames,
        tagNameFilter: filters.tagNameFilter,
        onRemoveFilter: handleRemoveFilter,
        onRemoveSort: handleRemoveSort,
        onRemoveTag: handleRemoveTag,
        onRemoveTagName: filters.removeTagName,
        onClearAll: handleClearAll,
    };

    return (
        <div id="tienda" className="px-4 py-8 sm:px-8 lg:px-20 lg:py-14 scroll-mt-24">
            {/* Title */}
            <div className="mb-8">
                <h1 className={clsx("text-start text-3xl sm:text-4xl lg:text-5xl font-black", theme === "dark" ? "text-base-content" : "text-blue-950")}>
                    Tienda de Productos
                </h1>
                <h5 className="mt-2 text-base-content/50 text-xl">Selecciona los productos que necesita tu equipo</h5>
                <div className="flex gap-2 items-center text-base-content/60 mt-2">
                    <FaBoxOpen />
                    <p className="text-bae font-semibold">
                        {products.totalRecords} resultado{products.totalRecords !== 1 ? "s" : ""} encontrado{products.totalRecords !== 1 ? "s" : ""}
                    </p>
                </div>
            </div>


            <div className="w-full min-h-screen rounded-3xl">
                <div className="flex flex-col lg:flex-row gap-6 xl:gap-8">
                    {/* ── SIDEBAR (desktop) ── */}
                    <ShopSidebar {...sidebarCommonProps} />

                    {/* ── MAIN CONTENT ── */}
                    <div className="flex-1 min-w-0 flex flex-col gap-5">
                        {/* Toolbar + badges de filtros y etiquetas aplicadas */}
                        <ShopToolbar
                            sorts={filters.sorts}
                            onSortChange={filters.setSortDirection}
                            viewMode={viewMode}
                            onViewModeChange={handleToggleView}
                            onOpenMobileFilters={() => setShowMobileFilters(true)}
                        >
                            {/* Web (≥lg): tags dentro del toolbar (diseño intacto) */}
                            <div className="hidden lg:flex">
                                <ShopAppliedFilters {...appliedFiltersProps} />
                            </div>
                        </ShopToolbar>

                        {/* Mobile (<lg): tags en sección propia bajo el toolbar,
                            con chips compactos. `empty:hidden` evita el gap del
                            layout flex cuando no hay filtros aplicados */}
                        <div className="lg:hidden empty:hidden">
                            <ShopAppliedFilters {...appliedFiltersProps} compact />
                        </div>

                        {/* Resultados */}
                        <section className="relative flex flex-col items-center gap-4">
                            {/* Overlay de carga durante el debounce de etiquetas (1000ms) */}
                            {filters.isTagDebouncing && (
                                <div className="absolute inset-0 z-10 flex items-center justify-center bg-base-100/70 backdrop-blur-[1px] rounded-xl">
                                    <span className="flex items-center gap-2 text-sm font-semibold text-base-content/60 bg-base-100 border border-base-300 shadow-sm px-4 py-2 rounded-full">
                                        <span className="loading loading-spinner loading-sm text-primary" />
                                        Aplicando etiquetas...
                                    </span>
                                </div>
                            )}

                            {/* Loading */}
                            {products.isLoading && !products.error && !products.data && (
                                <ShopProductGrid
                                    products={[]}
                                    isLoading={true}
                                    viewMode={viewMode}
                                />
                            )}

                            {/* Error */}
                            {products.error && !products.data && !products.isLoading && (
                                <ShopEmptyState
                                    type="error"
                                    message="No se pudieron cargar los productos"
                                    onRetry={products.refetch}
                                />
                            )}

                            {/* Productos */}
                            {!products.isLoading && !products.error && products.data && (
                                <>
                                    {products.data.data && products.data.data.length > 0 ? (
                                        <>
                                            <div className="w-full">
                                                <ShopProductGrid
                                                    products={products.data.data}
                                                    isLoading={false}
                                                    viewMode={viewMode}
                                                />
                                            </div>
                                            <div className="mt-8 mb-4">
                                                <PaginationComponent
                                                    currentPage={navigation.currentPage}
                                                    onPageChange={handlePageChange}
                                                    totalPages={products.totalPages}
                                                />
                                            </div>
                                        </>
                                    ) : (
                                        <ShopEmptyState type="empty" />
                                    )}
                                </>
                            )}
                        </section>
                    </div>
                </div>

                {/* Drawer de filtros (mobile/tablet) */}
                <ShopMobileFilters
                    isOpen={showMobileFilters}
                    onClose={() => setShowMobileFilters(false)}
                    {...sidebarCommonProps}
                />

                {/* Sentinel para el botón "volver arriba": visible al llegar al final de la sección tienda */}
                <div ref={backToTopSentinelRef} aria-hidden="true" className="h-px w-full" />
            </div>

            <ShopBackToTop sentinelRef={backToTopSentinelRef} />
        </div>
    );
};

export default ShopV3;
