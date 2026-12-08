import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { PromoVideoPlaybackContext } from "./PromoVideoContext";

/**
 * Mantiene un solo video reproduciéndose por carrusel. Los videos se
 * registran al entrar al viewport y se liberan al salir; el primero visible
 * gana. Evita que ocho tarjetas descarguen y reproduzcan video a la vez.
 */
export const PromoVideoPlaybackProvider = ({
    children,
}: {
    children: ReactNode;
}) => {
    const visibleRef = useRef<string[]>([]);
    const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

    const requestActive = useCallback((id: string) => {
        if (!visibleRef.current.includes(id)) {
            visibleRef.current = [...visibleRef.current, id];
        }
        setActiveVideoId(visibleRef.current[0] ?? null);
    }, []);

    const releaseActive = useCallback((id: string) => {
        visibleRef.current = visibleRef.current.filter(
            (visibleId) => visibleId !== id
        );
        setActiveVideoId(visibleRef.current[0] ?? null);
    }, []);

    const value = useMemo(
        () => ({ activeVideoId, requestActive, releaseActive }),
        [activeVideoId, requestActive, releaseActive]
    );

    return (
        <PromoVideoPlaybackContext.Provider value={value}>
            {children}
        </PromoVideoPlaybackContext.Provider>
    );
};
