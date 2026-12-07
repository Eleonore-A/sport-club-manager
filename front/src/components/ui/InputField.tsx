import type { UseFormRegisterReturn } from "react-hook-form";

interface InputFieldProps {
    propsLabel?: string;
    propsId: string;
    propsType: string;
    propsPlaceholder?: string;
    propsError?: { message?: string }; // FieldError est trop strict : avec z.coerce.date(), React Hook Form donne pour birthDate un type d’erreur plus large. InputField n’a besoin que du message, donc on ne type que ça.
    propsRegister: UseFormRegisterReturn;
}

export default function InputField(props: InputFieldProps) {
    const {
        propsLabel,
        propsId,
        propsType,
        propsPlaceholder,
        propsError,
        propsRegister,
    } = props;
    return (
        <>
            <div className="form-control min-h-15">
                {propsLabel && (
                    <label className="label" htmlFor={propsId}>
                        <span className="label-text">{propsLabel}</span>
                    </label>
                )}
                <input
                    id={propsId}
                    type={propsType}
                    placeholder={propsPlaceholder}
                    className={`input focus:outline-hidden border border-[#5B8DB8] focus:border-[#F28C28] w-full ${propsError ? "input-error" : ""}`}
                    {...propsRegister}
                />
                {propsError && (
                    <div
                        className="text-error text-sm mt-1"
                        data-testid={`${propsId}-error`}
                    >
                        {propsError.message}
                    </div>
                )}
            </div>
        </>
    );
}
