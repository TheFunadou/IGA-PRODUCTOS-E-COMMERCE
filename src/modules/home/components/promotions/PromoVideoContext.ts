import { createContext, useContext } from "react";

export type PromoVideoPlayback = {
    activeVideoId: string | null;
    requestActive: (id: string) => void;
    releaseActive: (id: string) => void;
};

export const PromoVideoPlaybackContext =
    createContext<PromoVideoPlayback | null>(null);

export const usePromoVideoPlayback = () =>
    useContext(PromoVideoPlaybackContext);
