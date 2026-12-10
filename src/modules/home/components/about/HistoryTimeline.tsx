import clsx from "clsx";
import { FaCertificate } from "react-icons/fa6";
import { useThemeStore } from "../../../../layouts/states/themeStore";
import { milestones } from "../../data/about";
import type { Milestone } from "../../data/about";
import InstitutionalTrust from "./InstitutionalTrust";

const NormChip = ({ children }: { children: string }) => (
    <span className="mx-0.5 inline-block whitespace-nowrap rounded bg-base-200 px-1.5 py-0.5 align-middle font-mono text-[10px] font-semibold text-base-content/70">
        {children}
    </span>
);

const renderBody = (milestone: Milestone, isDark: boolean) => {
    if (!milestone.emphasis) return milestone.body;

    const emphasisIndex = milestone.body.indexOf(milestone.emphasis);
    if (emphasisIndex === -1) return milestone.body;

    return (
        <>
            {milestone.body.slice(0, emphasisIndex)}
            <strong
                className={clsx(
                    "font-bold",
                    milestone.highlight
                        ? isDark
                            ? "text-amber-300"
                            : "text-amber-700"
                        : "text-primary"
                )}
            >
                {milestone.emphasis}
            </strong>
            {milestone.body.slice(emphasisIndex + milestone.emphasis.length)}
        </>
    );
};

const HistoryTimeline = () => {
    const { theme } = useThemeStore();
    const isDark = theme === "dark";

    return (
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,0.85fr)] xl:gap-10">
            <ol className="relative ml-2 border-l border-primary/25 sm:ml-3">
                {milestones.map((milestone) => (
                    <li
                        key={milestone.year}
                        className="relative pb-6 pl-6 last:pb-0 sm:pl-8"
                    >
                        <span
                            className={clsx(
                                "absolute -left-[7px] top-6 size-3.5 rounded-full border-2 bg-base-100",
                                milestone.highlight
                                    ? "border-amber-400"
                                    : "border-primary/60"
                            )}
                            aria-hidden="true"
                        />

                        <article
                            className={clsx(
                                "rounded-xl border p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5",
                                milestone.highlight
                                    ? "border-amber-400/50 bg-amber-400/[0.07]"
                                    : "border-base-200 bg-base-100"
                            )}
                        >
                            <div className="flex flex-wrap items-center gap-2.5">
                                <span
                                    className={clsx(
                                        "font-staatliches text-2xl leading-none tracking-wide",
                                        isDark ? "text-base-content" : "text-blue-950"
                                    )}
                                >
                                    {milestone.year}
                                </span>
                                <span className="rounded-full border border-base-200 bg-base-200/50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-base-content/50">
                                    {milestone.category}
                                </span>
                                {milestone.highlight && (
                                    <FaCertificate
                                        className="ml-auto text-amber-500"
                                        aria-hidden="true"
                                    />
                                )}
                            </div>

                            <p className="mt-2 text-sm leading-6 text-pretty text-base-content/75">
                                {renderBody(milestone, isDark)}
                                {milestone.norms?.map((norm) => (
                                    <NormChip key={norm}>{norm}</NormChip>
                                ))}
                            </p>
                        </article>
                    </li>
                ))}
            </ol>

            <div className="xl:self-start">
                <InstitutionalTrust />
            </div>
        </div>
    );
};

export default HistoryTimeline;
