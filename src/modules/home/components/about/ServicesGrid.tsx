import { FaCheck } from "react-icons/fa6";
import { servicePillars } from "../../data/about";

const ServicesGrid = () => (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        {servicePillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
                <article
                    key={pillar.title}
                    className="group flex flex-col rounded-2xl border border-base-200 bg-base-100 p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md sm:p-6"
                >
                    <div className="flex items-start gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-dashed border-primary/40 bg-primary/10 text-primary">
                            <Icon className="text-lg" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                            <h3 className="text-base font-bold text-base-content sm:text-lg">
                                {pillar.title}
                            </h3>
                            <p className="mt-0.5 hidden text-xs leading-snug text-base-content/55 sm:block">
                                {pillar.intro}
                            </p>
                        </div>
                    </div>

                    <ul className="mt-3.5 flex flex-1 flex-col gap-1.5 sm:mt-4 sm:gap-2">
                        {pillar.items.map((item) => (
                            <li
                                key={item}
                                className="flex gap-2 text-xs leading-5 text-base-content/75 sm:text-sm sm:leading-6"
                            >
                                <FaCheck
                                    className="mt-1 shrink-0 text-[10px] text-success"
                                    aria-hidden="true"
                                />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>

                    {pillar.stat && (
                        <div className="mt-3.5 flex items-baseline justify-between gap-3 rounded-xl border border-base-200 bg-base-200/40 px-3.5 py-2.5 sm:mt-4">
                            <span className="font-staatliches text-xl leading-none text-primary sm:text-2xl">
                                {pillar.stat.value}
                            </span>
                            <span className="text-right text-[10px] uppercase tracking-[0.14em] text-base-content/45">
                                {pillar.stat.label}
                            </span>
                        </div>
                    )}
                </article>
            );
        })}
    </div>
);

export default ServicesGrid;
