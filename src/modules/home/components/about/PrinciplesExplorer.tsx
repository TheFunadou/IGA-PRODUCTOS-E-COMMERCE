import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import clsx from "clsx";
import { MdKeyboardArrowRight } from "react-icons/md";
import { principles } from "../../data/about";
import type { PrincipleKey } from "../../data/about";

const PrinciplesExplorer = () => {
    const [activeKey, setActiveKey] = useState<PrincipleKey>("mision");
    const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
    const activeIndex = principles.findIndex((principle) => principle.key === activeKey);

    const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        let nextIndex = index;

        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
            nextIndex = (index + 1) % principles.length;
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
            nextIndex = (index - 1 + principles.length) % principles.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = principles.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        const nextPrinciple = principles[nextIndex];
        setActiveKey(nextPrinciple.key);
        tabRefs.current[nextPrinciple.key]?.focus();
    };

    return (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-6">
            <div
                role="tablist"
                aria-orientation="vertical"
                aria-label="Principios de IGA"
                className="hidden lg:flex lg:flex-col lg:gap-3"
            >
                {principles.map((principle, index) => {
                    const Icon = principle.icon;
                    const selected = principle.key === activeKey;

                    return (
                        <button
                            key={principle.key}
                            ref={(node) => {
                                tabRefs.current[principle.key] = node;
                            }}
                            type="button"
                            role="tab"
                            id={`principle-tab-${principle.key}`}
                            aria-selected={selected}
                            aria-controls={`principle-panel-${principle.key}`}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => setActiveKey(principle.key)}
                            onKeyDown={(event) => onTabKeyDown(event, index)}
                            className={clsx(
                                "group flex w-full items-center gap-4 rounded-xl border px-4 py-4 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                                selected
                                    ? "border-blue-950 bg-blue-950 text-white shadow-lg shadow-blue-950/15"
                                    : "border-base-200 bg-base-100 text-base-content/70 hover:border-primary/40 hover:shadow-sm"
                            )}
                        >
                            <span
                                className={clsx(
                                    "font-mono text-[11px] font-bold tracking-widest",
                                    selected ? "text-primary" : "text-base-content/35"
                                )}
                            >
                                0{index + 1}
                            </span>
                            <span
                                className={clsx(
                                    "grid size-9 shrink-0 place-items-center rounded-full border",
                                    selected
                                        ? "border-white/20 bg-white/10 text-white"
                                        : "border-base-200 bg-base-200/50 text-base-content/60"
                                )}
                            >
                                <Icon className="text-lg" aria-hidden="true" />
                            </span>
                            <span className="min-w-0 flex-1 text-sm font-bold sm:text-base">
                                {principle.title}
                            </span>
                            <MdKeyboardArrowRight
                                className={clsx(
                                    "shrink-0 text-xl transition-transform",
                                    selected
                                        ? "rotate-90 text-white/70"
                                        : "text-base-content/30 group-hover:text-primary"
                                )}
                                aria-hidden="true"
                            />
                        </button>
                    );
                })}
            </div>

            <div className="relative hidden overflow-hidden rounded-2xl bg-blue-950 shadow-md lg:grid">
                <span className="principle-watermark" aria-hidden="true">
                    0{activeIndex + 1}
                </span>
                <span className="principle-grid" aria-hidden="true" />

                {principles.map((principle) => {
                    const Icon = principle.icon;
                    const selected = principle.key === activeKey;

                    return (
                        <div
                            key={principle.key}
                            id={`principle-panel-${principle.key}`}
                            role="tabpanel"
                            aria-labelledby={`principle-tab-${principle.key}`}
                            aria-hidden={!selected}
                            tabIndex={0}
                            className={clsx(
                                "col-start-1 row-start-1 flex flex-col justify-center gap-4 p-8 transition-opacity duration-300 xl:p-10",
                                selected ? "visible opacity-100" : "invisible opacity-0"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-dashed border-amber-300/40 bg-amber-300/10 text-amber-300">
                                    <Icon className="text-2xl" aria-hidden="true" />
                                </span>
                                <h3 className="font-staatliches text-3xl tracking-wide text-white sm:text-4xl">
                                    {principle.title}
                                </h3>
                            </div>
                            <div className="max-w-prose space-y-3 text-sm leading-7 text-blue-100/90 sm:text-[15px]">
                                {principle.paragraphs.map((paragraph, index) => (
                                    <p key={index} className="text-pretty">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="flex flex-col gap-3 lg:hidden">
                {principles.map((principle) => {
                    const Icon = principle.icon;
                    const open = principle.key === activeKey;

                    return (
                        <div
                            key={principle.key}
                            className={clsx(
                                "overflow-hidden rounded-xl border transition-colors",
                                open
                                    ? "border-blue-950 bg-blue-950"
                                    : "border-base-200 bg-base-100"
                            )}
                        >
                            <button
                                type="button"
                                aria-expanded={open}
                                aria-controls={`principle-accordion-${principle.key}`}
                                onClick={() => setActiveKey(principle.key)}
                                className={clsx(
                                    "flex w-full items-center gap-3 px-4 py-4 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary",
                                    open ? "text-white" : "text-base-content/75"
                                )}
                            >
                                <span
                                    className={clsx(
                                        "grid size-9 shrink-0 place-items-center rounded-full border",
                                        open
                                            ? "border-white/20 bg-white/10 text-white"
                                            : "border-base-200 bg-base-200/50 text-base-content/60"
                                    )}
                                >
                                    <Icon className="text-lg" aria-hidden="true" />
                                </span>
                                <span className="flex-1 text-sm font-bold sm:text-base">
                                    {principle.title}
                                </span>
                                <MdKeyboardArrowRight
                                    className={clsx(
                                        "text-xl transition-transform",
                                        open
                                            ? "rotate-90 text-white/70"
                                            : "text-base-content/30"
                                    )}
                                    aria-hidden="true"
                                />
                            </button>
                            <div
                                id={`principle-accordion-${principle.key}`}
                                hidden={!open}
                                className="space-y-3 px-4 pb-5 text-sm leading-7 text-blue-100/90"
                            >
                                {principle.paragraphs.map((paragraph, index) => (
                                    <p key={index} className="text-pretty">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default PrinciplesExplorer;
