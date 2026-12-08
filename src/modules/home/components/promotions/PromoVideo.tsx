import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { PromoMedia } from "./promotions.types";
import { usePromoVideoPlayback } from "./PromoVideoContext";

type VideoMedia = Extract<PromoMedia, { kind: "video" }>;

type PromoVideoProps = {
    itemId: string;
    media: VideoMedia;
};

const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const prefersSaveData = () => {
    const connection = (
        navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    return connection?.saveData === true;
};

/**
 * Video de fondo silenciado. Reglas:
 * - Autoplay solo cuando la tarjeta está visible (>= 60%).
 * - Se pausa al salir del viewport o al ocultar la pestaña.
 * - Respeta prefers-reduced-motion y saveData: muestra poster y un botón.
 * - Si el navegador bloquea el play(), cae al poster con control manual.
 * - Un solo video activo por carrusel (contexto).
 */
export const PromoVideo = ({ itemId, media }: PromoVideoProps) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const playback = usePromoVideoPlayback();
    const requestActive = playback?.requestActive;
    const releaseActive = playback?.releaseActive;
    const [visible, setVisible] = useState(false);
    const [documentVisible, setDocumentVisible] = useState(
        () => typeof document === "undefined" || !document.hidden
    );
    const [manualPause, setManualPause] = useState(false);
    const [failed, setFailed] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [motionAllowed] = useState(() => !prefersReducedMotion());
    const [saveData] = useState(() => prefersSaveData());

    useEffect(() => {
        const video = videoRef.current;
        if (!video || typeof IntersectionObserver === "undefined") {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                setVisible(Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.6));
            },
            { threshold: [0, 0.6, 1] }
        );

        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const onVisibilityChange = () => setDocumentVisible(!document.hidden);
        document.addEventListener("visibilitychange", onVisibilityChange);
        return () =>
            document.removeEventListener("visibilitychange", onVisibilityChange);
    }, []);

    useEffect(() => {
        if (!requestActive || !releaseActive) return;
        if (visible) requestActive(itemId);
        else releaseActive(itemId);
        return () => releaseActive(itemId);
    }, [visible, itemId, requestActive, releaseActive]);

    const isActive = playback
        ? playback.activeVideoId === itemId
        : true;
    const shouldPlay =
        visible &&
        documentVisible &&
        isActive &&
        !manualPause &&
        !failed &&
        motionAllowed &&
        !saveData &&
        media.autoplay !== false;

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        if (shouldPlay) {
            const playPromise = video.play();
            if (playPromise) {
                playPromise.catch(() => {
                    // Autoplay bloqueado: dejamos el poster y el control visible.
                    setManualPause(true);
                });
            }
        } else {
            video.pause();
        }
    }, [shouldPlay]);

    const toggle = () => {
        const video = videoRef.current;
        if (!video) return;
        if (video.paused) {
            setManualPause(false);
            const playPromise = video.play();
            playPromise?.catch(() => setManualPause(true));
        } else {
            setManualPause(true);
            video.pause();
        }
    };

    const canPlayManually = !failed && (saveData || !motionAllowed || manualPause);
    const showControl = !failed && (canPlayManually || isPlaying);

    return (
        <>
            {media.poster ? (
                <img
                    src={media.poster}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full ${
                        media.objectFit === "contain"
                            ? "object-contain"
                            : "object-cover"
                    }`}
                />
            ) : null}

            {!failed ? (
                <video
                    ref={videoRef}
                    poster={media.poster || undefined}
                    muted
                    loop={media.loop !== false}
                    playsInline
                    preload="metadata"
                    disablePictureInPicture
                    aria-hidden={!media.alt}
                    aria-label={media.alt}
                    tabIndex={-1}
                    onError={() => setFailed(true)}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    className={`pointer-events-none absolute inset-0 h-full w-full ${
                        media.objectFit === "contain"
                            ? "object-contain"
                            : "object-cover"
                    } ${isPlaying ? "opacity-100" : "opacity-0"}`}
                >
                    {media.webm ? (
                        <source src={media.webm} type="video/webm" />
                    ) : null}
                    <source src={media.src} type="video/mp4" />
                </video>
            ) : null}

            {showControl ? (
                <button
                    type="button"
                    onClick={toggle}
                    aria-label={
                        isPlaying ? "Pausar video" : "Reproducir video"
                    }
                    className="absolute bottom-3 right-3 z-30 grid h-8 w-8 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                    {isPlaying ? (
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                </button>
            ) : null}
        </>
    );
};
