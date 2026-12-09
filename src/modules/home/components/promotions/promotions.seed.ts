import type { PromosContent } from "./promotions.types";

/**
 * Respaldo local para que la home nunca se vea vacía si la API no responde
 * o el carrusel aún no se publicó. El contenido real vive en Postgres y se
 * administra desde el panel.
 */
export const HOME_PROMOS_SEED: PromosContent = [
    {
        id: "seed-bienvenida",
        view: "vertical",
        backgroundColor: "#F6F1E7",
        content: {
            firstText: {
                text: "Continúa comprando",
                size: "3xl",
                style: "bold",
            },
            secondText: {
                text: "Los favoritos de siempre, en un solo lugar.",
                size: "base",
            },
            thirdText: {
                text: "Encuentra lo que buscas en minutos.",
                size: "sm",
            },
            legendText: "Envío gratis desde $999",
            textColor: "#16130F",
            separation: "base",
            textPosition: "top",
            showActionButton: false,
            actionButtonLabel: "Ver productos",
        },
        action: { type: "internal", to: "/tienda" },
    },
    {
        id: "seed-audio",
        view: "vertical",
        backgroundColor: "#E8F0E9",
        content: {
            firstText: {
                text: "Hasta 30% en audio",
                size: "3xl",
                style: "bold",
            },
            secondText: {
                text: "Cascos, audífonos y bocinas para todos.",
                size: "base",
            },
            thirdText: {
                text: "Compara modelos y elige tu ajuste ideal.",
                size: "sm",
            },
            legendText: "Oferta válida hasta agotar existencias",
            textColor: "#16130F",
            separation: "base",
            textPosition: "top",
            showActionButton: false,
            actionButtonLabel: "Comprar ahora",
        },
        action: { type: "category", category: "cascos" },
    },
    {
        id: "seed-regalos",
        view: "vertical",
        backgroundColor: "#F3E9DC",
        content: {
            firstText: {
                text: "Tecnología para regalar",
                size: "3xl",
                style: "bold",
            },
            secondText: {
                text: "Ideas que sorprenden sin complicarte.",
                size: "base",
            },
            thirdText: {
                text: "Una selección lista para sorprender.",
                size: "sm",
            },
            legendText: "Selección especial de temporada",
            textColor: "#16130F",
            separation: "base",
            textPosition: "top",
            showActionButton: false,
            actionButtonLabel: "Descubrir ideas",
        },
        action: { type: "internal", to: "/tienda" },
    },
];
