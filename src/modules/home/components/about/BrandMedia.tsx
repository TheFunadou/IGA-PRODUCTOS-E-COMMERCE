import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import clsx from "clsx";
import {
    FaChevronLeft,
    FaChevronRight,
    FaImage,
    FaMagnifyingGlassPlus,
    FaPlay,
    FaVideo,
    FaXmark,
} from "react-icons/fa6";
import IGALogo from "../../../../assets/logo/IGA-LOGO.webp";
import { expoGallery, sampleVideos } from "../../data/about";
import type { SampleVideo } from "../../data/about";

type MediaTab = "videos" | "exposiciones";

const BrandMedia = () => {
    const [tab, setTab] = useState<MediaTab>("videos");
    const [activeVideo, setActiveVideo] = useState<SampleVideo | null>(null);
    const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
    const videoDialogRef = useRef<HTMLDialogElement>(null);
    const imageDialogRef = useRef<HTMLDialogElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    const activeImage =
        activeImageIndex === null ? null : expoGallery[activeImageIndex];

    const openVideo = (video: SampleVideo) => {
        setActiveVideo(video);
        videoDialogRef.current?.showModal();
    };

    const openImage = (index: number) => {
        setActiveImageIndex(index);
        imageDialogRef.current?.showModal();
    };

    const showPreviousImage = () => {
        setActiveImageIndex((current) =>
            current === null
                ? null
                : (current - 1 + expoGallery.length) % expoGallery.length
        );
    };

    const showNextImage = () => {
        setActiveImageIndex((current) =>
            current === null ? null : (current + 1) % expoGallery.length
        );
    };

    const onImageKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            showPreviousImage();
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            showNextImage();
        }
    };

    const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

        event.preventDefault();
        const nextTab: MediaTab = tab === "videos" ? "exposiciones" : "videos";
        setTab(nextTab);
        document.getElementById(`media-tab-${nextTab}`)?.focus();
    };

    const scrollTrack = (direction: "left" | "right") => {
        const track = trackRef.current;
        if (!track) return;

        track.scrollBy({
            left: (direction === "left" ? -1 : 1) * track.clientWidth * 0.8,
            behavior: "smooth",
        });
    };

    return (
        <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div
                    role="tablist"
                    aria-label="Videos y exposiciones"
                    className="inline-flex rounded-full border border-base-200 bg-base-200/40 p-1"
                >
                    <button
                        type="button"
                        role="tab"
                        id="media-tab-videos"
                        aria-selected={tab === "videos"}
                        aria-controls="media-panel-videos"
                        tabIndex={tab === "videos" ? 0 : -1}
                        onClick={() => setTab("videos")}
                        onKeyDown={onTabKeyDown}
                        className={clsx(
                            "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-[13px]",
                            tab === "videos"
                                ? "bg-base-100 text-primary shadow-sm"
                                : "text-base-content/55 hover:text-primary"
                        )}
                    >
                        <FaVideo className="text-sm" aria-hidden="true" />
                        Videos
                        <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] text-primary">
                            {sampleVideos.length}
                        </span>
                    </button>
                    <button
                        type="button"
                        role="tab"
                        id="media-tab-exposiciones"
                        aria-selected={tab === "exposiciones"}
                        aria-controls="media-panel-exposiciones"
                        tabIndex={tab === "exposiciones" ? 0 : -1}
                        onClick={() => setTab("exposiciones")}
                        onKeyDown={onTabKeyDown}
                        className={clsx(
                            "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-[13px]",
                            tab === "exposiciones"
                                ? "bg-base-100 text-primary shadow-sm"
                                : "text-base-content/55 hover:text-primary"
                        )}
                    >
                        <FaImage className="text-sm" aria-hidden="true" />
                        Exposiciones
                        <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] text-primary">
                            {expoGallery.length}
                        </span>
                    </button>
                </div>

                {tab === "videos" && (
                    <div className="hidden items-center gap-2 sm:flex">
                        <button
                            type="button"
                            onClick={() => scrollTrack("left")}
                            aria-label="Ver videos anteriores"
                            className="btn btn-sm btn-circle border border-base-200 bg-base-100"
                        >
                            <FaChevronLeft className="text-xs" aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollTrack("right")}
                            aria-label="Ver más videos"
                            className="btn btn-sm btn-circle border border-base-200 bg-base-100"
                        >
                            <FaChevronRight className="text-xs" aria-hidden="true" />
                        </button>
                    </div>
                )}
            </div>

            <div
                id="media-panel-videos"
                role="tabpanel"
                aria-labelledby="media-tab-videos"
                hidden={tab !== "videos"}
            >
                {tab === "videos" && (
                    <>
                        <div
                            ref={trackRef}
                            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        >
                            {sampleVideos.map((video) => (
                                <button
                                    key={video.videoUrl}
                                    type="button"
                                    onClick={() => openVideo(video)}
                                    aria-label={`Reproducir video: ${video.title}`}
                                    className="about-video-card group relative aspect-[9/16] w-40 shrink-0 snap-start overflow-hidden rounded-xl border border-base-200 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-44 md:w-52"
                                >
                                    <span className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-3">
                                        <img
                                            src={IGALogo}
                                            alt=""
                                            loading="lazy"
                                            className="h-5 w-auto brightness-0 invert"
                                        />
                                        <span className="rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-white/80">
                                            Video
                                        </span>
                                    </span>

                                    <span className="absolute inset-0 z-10 grid place-items-center">
                                        <span className="grid size-14 place-items-center rounded-full bg-white/95 text-blue-950 shadow-xl transition-transform duration-300 group-hover:scale-110">
                                            <FaPlay
                                                className="ml-0.5 text-lg"
                                                aria-hidden="true"
                                            />
                                        </span>
                                    </span>

                                    <span className="absolute inset-x-0 bottom-0 z-10 bg-linear-to-t from-blue-950 via-blue-950/75 to-transparent p-3 pt-8">
                                        <span className="line-clamp-2 text-xs font-semibold leading-snug text-white sm:text-[13px]">
                                            {video.title}
                                        </span>
                                    </span>
                                </button>
                            ))}
                        </div>
                        <p className="mt-1 text-[11px] text-base-content/45">
                            Toca un video para verlo en grande.
                        </p>
                    </>
                )}
            </div>

            <div
                id="media-panel-exposiciones"
                role="tabpanel"
                aria-labelledby="media-tab-exposiciones"
                hidden={tab !== "exposiciones"}
            >
                {tab === "exposiciones" && (
                    <>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                            {expoGallery.map((image, index) => (
                                <button
                                    key={image.url}
                                    type="button"
                                    onClick={() => openImage(index)}
                                    aria-label={`Ampliar ${image.alt}`}
                                    className="group relative aspect-square w-full overflow-hidden rounded-xl border border-base-200 bg-base-100 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                >
                                    <img
                                        src={image.url}
                                        alt={image.alt}
                                        loading="lazy"
                                        decoding="async"
                                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <span className="absolute inset-0 grid place-items-center bg-blue-950/0 transition-colors duration-300 group-hover:bg-blue-950/25">
                                        <FaMagnifyingGlassPlus
                                            className="text-2xl text-white opacity-0 drop-shadow transition-opacity duration-300 group-hover:opacity-100"
                                            aria-hidden="true"
                                        />
                                    </span>
                                </button>
                            ))}
                        </div>
                        <p className="mt-3 text-[11px] text-base-content/45">
                            Toca una imagen para ampliarla.
                        </p>
                    </>
                )}
            </div>

            <dialog
                ref={imageDialogRef}
                className="modal"
                aria-labelledby="about-image-caption"
                onClose={() => setActiveImageIndex(null)}
                onKeyDown={onImageKeyDown}
            >
                <div className="modal-box max-h-[92vh] w-[min(94vw,64rem)] max-w-[94vw] p-3 sm:p-4">
                    <div className="flex items-center justify-between gap-3 pb-2">
                        <p
                            id="about-image-caption"
                            className="truncate text-xs font-semibold text-base-content/70 sm:text-sm"
                        >
                            {activeImage?.alt}
                        </p>
                        <form method="dialog">
                            <button
                                type="submit"
                                aria-label="Cerrar"
                                className="btn btn-sm btn-circle btn-ghost"
                            >
                                <FaXmark aria-hidden="true" />
                            </button>
                        </form>
                    </div>

                    <div className="relative flex max-h-[75vh] min-h-[16rem] items-center justify-center overflow-hidden rounded-lg bg-base-300/40">
                        {activeImage && (
                            <img
                                src={activeImage.url}
                                alt={activeImage.alt}
                                className="max-h-[75vh] w-auto max-w-full object-contain"
                            />
                        )}
                        <button
                            type="button"
                            onClick={showPreviousImage}
                            aria-label="Imagen anterior"
                            className="btn btn-circle btn-sm absolute left-2 top-1/2 -translate-y-1/2 border border-base-200 bg-base-100/85"
                        >
                            <FaChevronLeft className="text-xs" aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            onClick={showNextImage}
                            aria-label="Imagen siguiente"
                            className="btn btn-circle btn-sm absolute right-2 top-1/2 -translate-y-1/2 border border-base-200 bg-base-100/85"
                        >
                            <FaChevronRight className="text-xs" aria-hidden="true" />
                        </button>
                        {activeImageIndex !== null && (
                            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-blue-950/70 px-2.5 py-1 text-[11px] font-semibold text-white">
                                {activeImageIndex + 1} / {expoGallery.length}
                            </span>
                        )}
                    </div>
                </div>
                <form method="dialog" className="modal-backdrop">
                    <button>Cerrar</button>
                </form>
            </dialog>

            <dialog
                ref={videoDialogRef}
                className="modal"
                aria-labelledby="about-video-title"
                onClose={() => setActiveVideo(null)}
            >
                <div className="modal-box w-[min(92vw,24rem,calc(78vh*9/16))] max-w-[92vw] overflow-hidden bg-base-300 p-0">
                    <div className="flex items-center justify-between gap-2 bg-blue-950 px-3 py-2">
                        <p
                            id="about-video-title"
                            className="truncate text-xs font-semibold text-white"
                        >
                            {activeVideo?.title}
                        </p>
                        <form method="dialog">
                            <button
                                type="submit"
                                aria-label="Cerrar"
                                className="btn btn-xs btn-circle btn-ghost text-white"
                            >
                                <FaXmark aria-hidden="true" />
                            </button>
                        </form>
                    </div>
                    <div className="aspect-[9/16] w-full bg-blue-950">
                        {activeVideo && (
                            <iframe
                                src={activeVideo.videoUrl}
                                title={activeVideo.title}
                                style={{ border: 0 }}
                                scrolling="no"
                                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                                allowFullScreen
                                className="h-full w-full"
                            />
                        )}
                    </div>
                </div>
                <form method="dialog" className="modal-backdrop">
                    <button>Cerrar</button>
                </form>
            </dialog>
        </>
    );
};

export default BrandMedia;
