import {
    useEffect,
    useRef,
    useState,
    type MouseEvent,
} from "react";
import clsx from "clsx";
import {
    FaArrowRight,
    FaCheck,
    FaCopy,
    FaRegEnvelope,
    FaWhatsapp,
} from "react-icons/fa6";
import { BiMessageDetail } from "react-icons/bi";
import { MdErrorOutline } from "react-icons/md";
import { Link } from "react-router-dom";
import {
    buildContactMessage,
    buildContactSubject,
    buildEmailHref,
    buildWhatsAppHref,
    type ContactReason,
} from "../../data/contact";
import { trackLead } from "../../../analytics/MetaEvents";

interface ContactComposerProps {
    reason: ContactReason | null;
}

interface FormField {
    id: string;
    label: string;
    placeholder: string;
    required?: boolean;
    textarea?: boolean;
    autoComplete?: string;
}

const nameField: FormField = {
    id: "name",
    label: "Nombre y apellido",
    placeholder: "Ej. Ana López",
    required: true,
    autoComplete: "name",
};

const companyField: FormField = {
    id: "company",
    label: "Empresa",
    placeholder: "Nombre de tu empresa (opcional)",
    autoComplete: "organization",
};

const contactField: FormField = {
    id: "contact",
    label: "Correo o teléfono de contacto",
    placeholder: "Ej. ana@empresa.com o +52 921 000 0000",
    required: true,
    autoComplete: "email",
};

const messageField: FormField = {
    id: "message",
    label: "Cuéntanos qué necesitas",
    placeholder: "Describe tu solicitud con el mayor detalle posible.",
    required: true,
    textarea: true,
};

const copyToClipboard = async (text: string) => {
    try {
        if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch {
        // Se intenta el fallback clásico.
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
};

interface FieldProps {
    field: FormField;
    value: string;
    error?: string;
    spanFull?: boolean;
    onChange: (id: string, value: string) => void;
    onBlur: (field: FormField) => void;
}

const Field = ({
    field,
    value,
    error,
    spanFull = false,
    onChange,
    onBlur,
}: FieldProps) => {
    const id = `contact-${field.id}`;
    const errorId = `${id}-error`;
    const describedBy = error ? errorId : undefined;

    return (
        <div className={clsx((field.textarea || spanFull) && "sm:col-span-2")}>
            <label
                htmlFor={id}
                className="text-xs font-bold text-base-content/70"
            >
                {field.label}
                {field.required && (
                    <span className="ml-0.5 text-error" aria-hidden="true">
                        *
                    </span>
                )}
            </label>
            {field.textarea ? (
                <textarea
                    id={id}
                    name={field.id}
                    value={value}
                    onChange={(event) => onChange(field.id, event.target.value)}
                    onBlur={() => onBlur(field)}
                    placeholder={field.placeholder}
                    rows={5}
                    required={field.required}
                    aria-invalid={Boolean(error)}
                    aria-describedby={describedBy}
                    className={clsx(
                        "textarea textarea-bordered mt-1.5 min-h-32 w-full rounded-xl bg-base-100 placeholder:text-base-content/65",                        error && "textarea-error"
                    )}
                />
            ) : (
                <input
                    id={id}
                    name={field.id}
                    type="text"
                    value={value}
                    onChange={(event) => onChange(field.id, event.target.value)}
                    onBlur={() => onBlur(field)}
                    placeholder={field.placeholder}
                    required={field.required}
                    autoComplete={field.autoComplete}
                    aria-invalid={Boolean(error)}
                    aria-describedby={describedBy}
                    className={clsx(
                        "input input-bordered mt-1.5 min-h-11 w-full rounded-xl bg-base-100 placeholder:text-base-content/65",
                        error && "input-error"
                    )}
                />
            )}
            {error && (
                <p id={errorId} className="mt-1 text-xs text-error">
                    {error}
                </p>
            )}
        </div>
    );
};

const ContactComposer = ({ reason }: ContactComposerProps) => {
    const [values, setValues] = useState<Record<string, string>>({});
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [copied, setCopied] = useState(false);
    const [copyError, setCopyError] = useState(false);
    const [handoff, setHandoff] = useState<"whatsapp" | "email" | null>(null);
    const [focusSummary, setFocusSummary] = useState(false);
    const summaryRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setErrors({});
        setHandoff(null);
        setCopied(false);
        setCopyError(false);
        setFocusSummary(false);
    }, [reason]);

    useEffect(() => {
        if (!copied) return;

        const timeout = window.setTimeout(() => setCopied(false), 2200);
        return () => window.clearTimeout(timeout);
    }, [copied]);

    useEffect(() => {
        if (!focusSummary || Object.keys(errors).length === 0) return;

        summaryRef.current?.focus();
        setFocusSummary(false);
    }, [focusSummary, errors]);

    if (!reason) {
        return (
            <div className="rounded-2xl border border-dashed border-base-300 bg-base-100 px-5 py-10 text-center shadow-sm sm:px-8">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
                    <BiMessageDetail
                        className="text-2xl"
                        aria-hidden="true"
                    />
                </span>
                <h3 className="mt-4 text-lg font-bold text-base-content sm:text-xl">
                    Primero elige un motivo
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-base-content/60">
                    Así preparamos el mensaje con los datos correctos y te
                    dirigimos con la persona indicada.
                </p>
                <a
                    href="#motivo"
                    className="btn btn-primary mt-5 min-h-11 rounded-xl gap-2"
                >
                    Elegir motivo
                    <FaArrowRight
                        className="text-sm"
                        aria-hidden="true"
                    />
                </a>
            </div>
        );
    }

    const allFields: FormField[] = [
        nameField,
        companyField,
        contactField,
        ...reason.fields,
        messageField,
    ];

    const errorEntries = allFields.filter((field) => errors[field.id]);

    const clearError = (id: string) => {
        setErrors((previous) => {
            if (!previous[id]) return previous;
            const next = { ...previous };
            delete next[id];
            return next;
        });
    };

    const handleChange = (id: string, value: string) => {
        setValues((previous) => ({ ...previous, [id]: value }));
        clearError(id);
        setHandoff(null);
        setCopied(false);
        setCopyError(false);
    };

    const handleBlur = (field: FormField) => {
        if (!field.required || values[field.id]?.trim()) return;
        setErrors((previous) => ({
            ...previous,
            [field.id]: "Completa este campo para continuar.",
        }));
    };

    const validate = () => {
        const nextErrors: Record<string, string> = {};

        allFields.forEach((field) => {
            if (field.required && !values[field.id]?.trim()) {
                nextErrors[field.id] =
                    "Completa este campo para continuar.";
            }
        });

        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) {
            setFocusSummary(true);
            return false;
        }

        return true;
    };

    const handleCopy = async () => {
        const text = buildContactMessage(reason, values, {
            placeholders: true,
        });
        const success = await copyToClipboard(text);

        setCopyError(!success);
        setCopied(success);
        if (success) setHandoff(null);
    };

    const handleChannelClick =
        (channel: "whatsapp" | "email") =>
        (event: MouseEvent<HTMLAnchorElement>) => {
            if (!validate()) {
                event.preventDefault();
                return;
            }

            trackLead(`contact_composer_${channel}_${reason.id}`);
            setHandoff(channel);
            setCopied(false);
            setCopyError(false);
        };

    const sendBody = buildContactMessage(reason, values, {
        placeholders: false,
    });
    const subject = buildContactSubject(reason, values);
    const preview = buildContactMessage(reason, values);
    const whatsappHref = buildWhatsAppHref(sendBody);
    const emailHref = buildEmailHref(subject, sendBody);
    const isLongMessage = sendBody.length > 1800;

    return (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
            <form
                noValidate
                onSubmit={(event) => event.preventDefault()}
                className="rounded-2xl border border-base-200 bg-base-100 p-4 shadow-sm sm:p-6"
            >
                <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-base-content/65">
                            Motivo seleccionado
                        </p>
                        <h3 className="mt-1 text-lg font-bold leading-snug text-base-content">
                            {reason.label}
                        </h3>
                    </div>
                    <a
                        href="#motivo"
                        className="btn btn-ghost btn-xs rounded-lg text-primary hover:bg-primary/5"
                    >
                        Cambiar
                    </a>
                </div>

                {reason.helper && (
                    <Link
                        to={reason.helper.to}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                        {reason.helper.label}
                        <FaArrowRight
                            className="text-[10px]"
                            aria-hidden="true"
                        />
                    </Link>
                )}

                {errorEntries.length > 0 && (
                    <div
                        ref={summaryRef}
                        tabIndex={-1}
                        role="alert"
                        className="mt-4 rounded-xl border border-error/30 bg-error/10 p-3 focus:outline-2 focus:outline-error"
                    >
                        <div className="flex items-start gap-2">
                            <MdErrorOutline
                                className="mt-0.5 shrink-0 text-base text-error"
                                aria-hidden="true"
                            />
                            <p className="text-sm font-bold text-error">
                                Revisa los campos marcados
                            </p>
                        </div>
                        <ul className="mt-2 list-inside list-disc space-y-1 pl-1 text-xs text-error/90">
                            {errorEntries.map((field) => (
                                <li key={field.id}>
                                    <a
                                        href={`#contact-${field.id}`}
                                        className="underline underline-offset-2"
                                    >
                                        {field.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <Field
                        field={nameField}
                        value={values.name ?? ""}
                        error={errors.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />
                    <Field
                        field={companyField}
                        value={values.company ?? ""}
                        error={errors.company}
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />
                    <div className="sm:col-span-2">
                        <Field
                            field={contactField}
                            value={values.contact ?? ""}
                            error={errors.contact}
                            onChange={handleChange}
                            onBlur={handleBlur}
                        />
                    </div>
                    {reason.fields.map((field) => (
                        <Field
                            key={field.id}
                            field={field}
                            value={values[field.id] ?? ""}
                            error={errors[field.id]}
                            spanFull={reason.fields.length === 1}
                            onChange={handleChange}
                            onBlur={handleBlur}
                        />
                    ))}
                    <Field
                        field={messageField}
                        value={values.message ?? ""}
                        error={errors.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                    />
                </div>

                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                    <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleChannelClick("whatsapp")}
                        className="btn btn-success min-h-11 rounded-xl border-0 text-white hover:bg-green-600 sm:flex-1"
                    >
                        <FaWhatsapp
                            className="text-lg"
                            aria-hidden="true"
                        />
                        Enviar por WhatsApp
                    </a>
                    <a
                        href={emailHref}
                        onClick={handleChannelClick("email")}
                        className="btn btn-outline min-h-11 rounded-xl border-base-300 sm:flex-1"
                    >
                        <FaRegEnvelope
                            className="text-base"
                            aria-hidden="true"
                        />
                        Abrir correo
                    </a>
                </div>

                <p className="mt-3 text-[11px] leading-5 text-base-content/65">
                    No guardamos tu mensaje en este sitio. Al continuar se
                    abrirá WhatsApp o tu cliente de correo con el texto listo
                    para enviar.
                </p>
                {isLongMessage && (
                    <p className="mt-1 text-[11px] leading-5 text-warning">
                        El mensaje es largo; si tu cliente de correo lo corta,
                        usa “Copiar mensaje”.
                    </p>
                )}
                <div
                    aria-live="polite"
                    role="status"
                    className="mt-2 min-h-5 text-xs"
                >
                    {copyError && (
                        <span className="text-error">
                            No se pudo copiar. Selecciona el mensaje y cópialo
                            manualmente.
                        </span>
                    )}
                    {!copyError && copied && (
                        <span className="text-success">
                            Mensaje copiado.
                        </span>
                    )}
                    {!copyError && !copied && handoff === "whatsapp" && (
                        <span className="text-base-content/65">
                            Abrimos WhatsApp en una nueva pestaña. Si no se
                            abrió, usa “Copiar mensaje”.
                        </span>
                    )}
                    {!copyError && !copied && handoff === "email" && (
                        <span className="text-base-content/65">
                            Abrimos tu cliente de correo. Si no se abrió, usa
                            “Copiar mensaje”.
                        </span>
                    )}
                </div>
            </form>

            <div className="lg:sticky lg:top-24">
                <div className="overflow-hidden rounded-2xl border border-blue-900/30 bg-blue-950 shadow-lg shadow-blue-950/10">
                    <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
                        <div className="flex items-center gap-2">
                            <span
                                className="size-2 rounded-full bg-primary"
                                aria-hidden="true"
                            />
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/70">
                                Vista previa
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={handleCopy}
                            className="btn btn-ghost btn-xs gap-1.5 text-blue-100 hover:bg-white/10 hover:text-white"
                        >
                            {copied ? (
                                <FaCheck
                                    className="text-sm text-success"
                                    aria-hidden="true"
                                />
                            ) : (
                                <FaCopy
                                    className="text-sm"
                                    aria-hidden="true"
                                />
                            )}
                            {copied ? "Copiado" : "Copiar mensaje"}
                        </button>
                    </div>
                    <pre className="max-h-[34rem] overflow-y-auto whitespace-pre-wrap break-words px-4 py-4 font-mono text-xs leading-6 text-white/80">
                        {preview}
                    </pre>
                    <p className="border-t border-white/10 px-4 py-2 text-[10px] leading-4 text-white/65">
                        Los textos entre corchetes son campos pendientes. Se
                        abrirá WhatsApp o tu cliente de correo; no se envía
                        desde este sitio.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ContactComposer;
