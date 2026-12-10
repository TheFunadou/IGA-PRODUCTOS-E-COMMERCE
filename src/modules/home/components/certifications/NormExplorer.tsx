import { useRef } from "react";
import type { KeyboardEvent } from "react";
import clsx from "clsx";
import { MdKeyboardArrowRight, MdOpenInNew } from "react-icons/md";
import {
    certificates,
    norms,
    NORM_GROUP_LABELS,
    type NormGroup,
    type NormKey,
} from "../../data/certifications";

interface NormExplorerProps {
    activeId: NormKey;
    onChange: (id: NormKey) => void;
}

const groups: NormGroup[] = ["nacional", "internacional"];

/** Explorador de normas: índice agrupado a la izquierda y ficha de documento a la derecha. */
const NormExplorer = ({ activeId, onChange }: NormExplorerProps) => {
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const activeIndex = norms.findIndex((norm) => norm.id === activeId);
    const active = norms[activeIndex] ?? norms[0];
    const linkedCertificates = certificates.filter((cert) => cert.normId === active.id);

    const selectTab = (index: number) => {
        const target = norms[index];
        if (!target) return;
        onChange(target.id);
        tabRefs.current[index]?.focus();
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const lastIndex = norms.length - 1;

        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
            event.preventDefault();
            selectTab(index === lastIndex ? 0 : index + 1);
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
            event.preventDefault();
            selectTab(index === 0 ? lastIndex : index - 1);
        } else if (event.key === "Home") {
            event.preventDefault();
            selectTab(0);
        } else if (event.key === "End") {
            event.preventDefault();
            selectTab(lastIndex);
        }
    };

    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-5">
            <div className="w-full shrink-0 lg:w-[38%]">
                <div
                    role="tablist"
                    aria-orientation="vertical"
                    aria-label="Normas y certificaciones"
                    className="flex flex-col gap-3"
                >
                    {groups.map((group) => {
                        const groupNorms = norms.filter((norm) => norm.group === group);

                        return (
                            <div key={group} role="presentation">
                                <p className="mb-2 px-1 font-mono text-xs font-bold uppercase tracking-[0.18em] text-base-content/45">
                                    {NORM_GROUP_LABELS[group]}
                                </p>
                                <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
                                    {groupNorms.map((norm) => {
                                        const index = norms.indexOf(norm);
                                        const selected = norm.id === activeId;

                                        return (
                                            <button
                                                key={norm.id}
                                                ref={(element) => {
                                                    tabRefs.current[index] = element;
                                                }}
                                                type="button"
                                                role="tab"
                                                id={`norma-tab-${norm.id}`}
                                                aria-selected={selected}
                                                aria-controls="norma-panel"
                                                tabIndex={selected ? 0 : -1}
                                                onClick={() => onChange(norm.id)}
                                                onKeyDown={(event) => handleKeyDown(event, index)}
                                                className={clsx(
                                                    "flex min-w-56 shrink-0 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-300 lg:min-w-0",
                                                    selected
                                                        ? "border-blue-950 bg-blue-950 text-white shadow-lg shadow-blue-950/20"
                                                        : "border-base-200 bg-base-100 text-base-content/75 hover:border-primary/40 hover:shadow-sm"
                                                )}
                                            >
                                                <span className="min-w-0">
                                                    <span
                                                        className={clsx(
                                                            "block font-mono text-sm font-semibold leading-tight",
                                                            selected ? "text-white" : "text-base-content"
                                                        )}
                                                    >
                                                        {norm.code}
                                                    </span>
                                                    <span
                                                        className={clsx(
                                                            "mt-0.5 block text-xs leading-tight",
                                                            selected ? "text-white/65" : "text-base-content/55"
                                                        )}
                                                    >
                                                        {norm.category}
                                                    </span>
                                                </span>
                                                <MdKeyboardArrowRight
                                                    className={clsx(
                                                        "shrink-0 text-lg transition-transform",
                                                        selected
                                                            ? "rotate-90 text-amber-300"
                                                            : "text-base-content/30"
                                                    )}
                                                    aria-hidden="true"
                                                />
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="min-w-0 flex-1">
                <div
                    key={active.id}
                    role="tabpanel"
                    id="norma-panel"
                    aria-labelledby={`norma-tab-${active.id}`}
                    tabIndex={0}
                    className="cert-sheet animate-fade-in-up relative overflow-hidden rounded-2xl border border-base-200 bg-base-100 p-5 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:p-7"
                >
                    <span
                        className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-amber-400 via-amber-300 to-transparent"
                        aria-hidden="true"
                    />
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-base-content/50 sm:text-xs">
                        Ficha · {active.category}
                    </p>
                    <h3 className="mt-2 font-staatliches text-3xl leading-none tracking-wide text-base-content sm:text-4xl">
                        {active.title}
                    </h3>
                    <p className="mt-3 max-w-prose text-[15px] leading-7 text-base-content/75 sm:text-base">
                        {active.description}
                    </p>

                    {active.products?.length ? (
                        <div className="mt-4">
                            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-base-content/50">
                                Cubre
                            </p>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {active.products.map((product) => (
                                    <span
                                        key={product}
                                        className="rounded-full border border-amber-500/40 bg-amber-400/10 px-3 py-1.5 text-[13px] font-semibold text-base-content/80"
                                    >
                                        {product}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ) : null}

                    <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-base-200 pt-4">
                        {active.issuer && (
                            <p className="font-mono text-xs uppercase tracking-wider text-base-content/55">
                                Emite · {active.issuer}
                            </p>
                        )}

                        {linkedCertificates.length === 1 && (
                            <a
                                href={linkedCertificates[0].href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-auto inline-flex items-center gap-1.5 text-[15px] font-bold text-primary hover:underline"
                            >
                                Ver certificado
                                <MdOpenInNew aria-hidden="true" />
                                <span className="sr-only">(se abre en una pestaña nueva)</span>
                            </a>
                        )}

                        {linkedCertificates.length > 1 && (
                            <a
                                href="#certificados"
                                className="ml-auto inline-flex items-center gap-1 text-[15px] font-bold text-primary hover:underline"
                            >
                                Ver los {linkedCertificates.length} certificados
                                <MdKeyboardArrowRight aria-hidden="true" />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NormExplorer;
