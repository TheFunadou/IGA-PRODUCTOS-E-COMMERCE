import clsx from "clsx";
import { FaArrowDown, FaArrowRight } from "react-icons/fa6";
import { IoCheckmarkCircle } from "react-icons/io5";
import { MdMoreHoriz } from "react-icons/md";
import {
    getContactReason,
    mainContactReasons,
    type ContactReasonId,
} from "../../data/contact";

interface ContactReasonPickerProps {
    selectedReasonId: ContactReasonId | null;
    onSelect: (reasonId: ContactReasonId) => void;
}

const ContactReasonPicker = ({
    selectedReasonId,
    onSelect,
}: ContactReasonPickerProps) => {
    const selectedReason = getContactReason(selectedReasonId);

    return (
        <fieldset>
            <legend className="sr-only">Motivo de contacto</legend>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {mainContactReasons.map((reason) => {
                    const Icon = reason.icon;
                    const selected = selectedReasonId === reason.id;

                    return (
                        <label
                            key={reason.id}
                            className={clsx(
                                "group relative flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all duration-200 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary",
                                selected
                                    ? "border-primary bg-primary/5 shadow-sm"
                                    : "border-base-200 bg-base-100 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
                            )}
                        >
                            <input
                                type="radio"
                                name="contact-reason"
                                value={reason.id}
                                checked={selected}
                                onChange={() => onSelect(reason.id)}
                                className="sr-only"
                            />
                            <span
                                className={clsx(
                                    "grid size-10 shrink-0 place-items-center rounded-xl border transition-colors",
                                    selected
                                        ? "border-primary bg-primary text-primary-content"
                                        : "border-dashed border-primary/30 bg-primary/10 text-primary"
                                )}
                            >
                                <Icon
                                    className="text-lg"
                                    aria-hidden="true"
                                />
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="block text-sm font-bold leading-snug text-base-content">
                                    {reason.label}
                                </span>
                                <span className="mt-1 block text-xs leading-5 text-base-content/65">
                                    {reason.description}
                                </span>
                            </span>
                            <span className="mt-1 shrink-0">
                                {selected ? (
                                    <IoCheckmarkCircle
                                        className="text-lg text-primary"
                                        aria-hidden="true"
                                    />
                                ) : (
                                    <FaArrowRight
                                        className="text-[11px] text-base-content/30 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
                                        aria-hidden="true"
                                    />
                                )}
                            </span>
                        </label>
                    );
                })}
            </div>

            <button
                type="button"
                onClick={() => onSelect("otro")}
                className={clsx(
                    "group mt-3 flex w-full items-center gap-3 rounded-2xl border border-dashed px-4 py-3 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                    selectedReasonId === "otro"
                        ? "border-primary bg-primary/5"
                        : "border-base-300 bg-base-100 hover:border-primary/40 hover:bg-base-200/30"
                )}
            >
                <span
                    className={clsx(
                        "grid size-9 shrink-0 place-items-center rounded-xl border",
                        selectedReasonId === "otro"
                            ? "border-primary bg-primary text-primary-content"
                            : "border-dashed border-primary/30 bg-primary/10 text-primary"
                    )}
                >
                    <MdMoreHoriz className="text-lg" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-base-content">
                        ¿Otro asunto?
                    </span>
                    <span className="mt-0.5 block text-xs leading-5 text-base-content/65">
                        Escríbenos y te dirigimos con la persona correcta.
                    </span>
                </span>
                {selectedReasonId === "otro" ? (
                    <IoCheckmarkCircle
                        className="shrink-0 text-lg text-primary"
                        aria-hidden="true"
                    />
                ) : (
                    <FaArrowRight
                        className="shrink-0 text-[11px] text-base-content/30 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
                        aria-hidden="true"
                    />
                )}
            </button>

            {selectedReason && (
                <div className="mt-4 flex flex-col gap-3 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-5 text-base-content/70 sm:text-sm">
                        Motivo seleccionado:{" "}
                        <strong className="font-bold text-base-content">
                            {selectedReason.label}
                        </strong>
                    </p>
                    <a
                        href="#preparar-mensaje"
                        className="btn btn-primary min-h-11 w-full rounded-xl gap-2 sm:w-auto"
                    >
                        Continuar al mensaje
                        <FaArrowDown
                            className="text-[11px]"
                            aria-hidden="true"
                        />
                    </a>
                </div>
            )}
        </fieldset>
    );
};

export default ContactReasonPicker;
