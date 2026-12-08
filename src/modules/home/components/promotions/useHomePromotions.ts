import { useQuery } from "@tanstack/react-query";
import { getPublicPromotions } from "./promotions.api";
import {
    normalizePromosContent,
} from "./promotions.normalize";
import { HOME_PROMOS_SEED } from "./promotions.seed";
import type { PromosContent } from "./promotions.types";

export type HomePromotionsState = {
    content: PromosContent;
    source: "api" | "seed";
};

const loadHomePromotions = async (): Promise<HomePromotionsState> => {
    try {
        const response = await getPublicPromotions("home");
        const content = normalizePromosContent(response.items);

        // Versión 0 = nunca se publicó. Mostramos el respaldo local para que
        // la home no arranque vacía. Si el carrusel está apagado o ya tiene
        // versión sin tarjetas, la sección se oculta y se respeta.
        if (
            response.version === 0 &&
            content.length === 0 &&
            response.isEnabled !== false
        ) {
            return {
                content: normalizePromosContent(HOME_PROMOS_SEED),
                source: "seed",
            };
        }

        return { content, source: "api" };
    } catch (error) {
        if (import.meta.env.DEV) {
            console.warn(
                "[promociones] No se pudo cargar el carrusel; usando respaldo local.",
                error
            );
        }
        return {
            content: normalizePromosContent(HOME_PROMOS_SEED),
            source: "seed",
        };
    }
};

export const useHomePromotions = () =>
    useQuery<HomePromotionsState>({
        queryKey: ["promotions", "home", "published"],
        queryFn: loadHomePromotions,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        refetchOnWindowFocus: false,
        retry: 1,
    });
