import api from "../../../../api/api.config";
import type { PromotionsPublicResponse } from "./promotions.types";

export const getPublicPromotions = async (
    key: string = "home"
): Promise<PromotionsPublicResponse> => {
    const { data } = await api.get<PromotionsPublicResponse>(
        "e-commerce/promotions",
        { params: { key } }
    );
    return data;
};
