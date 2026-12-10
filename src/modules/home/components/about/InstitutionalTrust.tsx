import { FaCircleCheck, FaLandmark } from "react-icons/fa6";
import { institutionalLogos } from "../../data/about";

const InstitutionalTrust = () => (
    <aside className="rounded-2xl border border-base-200 bg-base-100 p-5 shadow-sm sm:p-6">
        <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-dashed border-primary/40 bg-primary/10 text-primary">
                <FaLandmark className="text-lg" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold text-base-content">
                    Confianza institucional
                </h3>
                <p className="mt-0.5 text-xs leading-snug text-base-content/55">
                    Instituciones gubernamentales que requieren alta calidad
                </p>
            </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2.5">
            {institutionalLogos.map((logo) => (
                <div
                    key={logo.alt}
                    className="grid h-16 place-items-center rounded-xl border border-base-200 bg-white p-2.5"
                >
                    <img
                        src={logo.url}
                        alt={logo.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain mix-blend-multiply"
                    />
                </div>
            ))}
        </div>

        <p className="mt-4 flex items-center justify-center gap-1.5 border-t border-base-200 pt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-success">
            <FaCircleCheck className="text-xs" aria-hidden="true" />
            Proveedores acreditados
        </p>
    </aside>
);

export default InstitutionalTrust;
