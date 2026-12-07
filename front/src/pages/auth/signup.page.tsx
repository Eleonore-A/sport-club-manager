import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link } from "react-router";
import InputField from "../../components/ui/InputField";
import { useSignup } from "../../hooks/use-auth.service";
import { getAuthErrorMessage } from "../../utils/auth-error-message";

const schema = z
    .object({
        email: z
            .string()
            .min(1, "Une adresse mail est requise")
            .pipe(z.email({ error: "Email invalide" })),
        firstName: z.string().min(1, "Vous devez entrer un prénom"),
        lastName: z.string().min(1, "Vous devez entrer un nom"),
        birthDate: z.coerce
            .date({ message: "La date de naissance est requise" })
            .refine((date) => !isNaN(date.getTime()), {
                message: "La date saisie est invalide",
            })
            .refine((date) => date <= new Date(), {
                message: "Vous êtes dans le turfu?",
            })
            .refine(
                (date) => {
                    const maxAge = 120;
                    const minDate = new Date();
                    minDate.setFullYear(minDate.getFullYear() - maxAge);
                    return date >= minDate;
                },
                {
                    message:
                        "Bravo, vous avez battu le record de Jeanne Calment!",
                },
            )
            .refine(
                (date) => {
                    const minAge = 15;
                    const maxDate = new Date();
                    maxDate.setFullYear(maxDate.getFullYear() - minAge);
                    return date <= maxDate;
                },
                {
                    message:
                        "Vous devez avoir au moins 15 ans pour vous inscrire",
                    //obligation légale si on ne veut pas avoir à gérer les autorisations parentales
                },
            ),

        password: z
            .string()
            .min(1, "Le mot de passe est requis")
            .min(8, "8 caractères minimum")
            .regex(
                /[A-Z]/,
                "Le mot de passe doit contenir au moins une majuscule",
            )
            .regex(
                /[a-z]/,
                "Le mot de passe doit contenir au moins une minuscule",
            )
            .regex(/[0-9]/, "Le mot de passe doit contenir au moins un chiffre")
            .regex(
                /[-`!@#$%^&*()_+={}|\\:;"'<>,.?/~]/,
                "Le mot de passe doit contenir au moins un caractère spécial",
            ),
        passwordConfirm: z
            .string()
            .min(1, "Vous devez confirmer le mot de passe"),
    })
    .refine((data) => data.password === data.passwordConfirm, {
        message: "Les mots de passe ne correspondent pas",
        path: ["passwordConfirm"],
    });

export type SignupFormData = z.infer<typeof schema>;

export default function SignupPage() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({ resolver: zodResolver(schema) });

    const signupMutation = useSignup();
    const onSubmit = (data: SignupFormData) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { passwordConfirm, ...toSend } = data;
        signupMutation.mutate(toSend);
    };

    return (
        <>
            {/* h1 en screen reader only, pour l'accessibilité */}
            <h1 className="sr-only">Inscription</h1>
            <div className="min-h-screen flex items-center justify-center">
                <div className="card w-full max-w-sm bg-base-100">
                    <div className="card-body">
                        <img
                            src="/scm-logo.png"
                            alt="Sport Club Manager"
                            className="mx-auto size-24 mb-10"
                        />
                        <form
                            onSubmit={handleSubmit(onSubmit)}
                            className="space-y-3 w-full"
                            noValidate
                        >
                            <InputField
                                propsId="email"
                                propsType="email"
                                propsPlaceholder="Email"
                                propsError={errors.email}
                                propsRegister={register("email")}
                            />
                            <InputField
                                propsId="password"
                                propsType="password"
                                propsPlaceholder="Mot de passe"
                                propsError={errors.password}
                                propsRegister={register("password")}
                            />
                            <InputField
                                propsId="passwordConfirm"
                                propsType="password"
                                propsPlaceholder="Confirmez le mot de passe"
                                propsError={errors.passwordConfirm}
                                propsRegister={register("passwordConfirm")}
                            />{" "}
                            <InputField
                                propsId="firstName"
                                propsType="text"
                                propsPlaceholder="Prénom"
                                propsError={errors.firstName}
                                propsRegister={register("firstName")}
                            />
                            <InputField
                                propsId="lastName"
                                propsType="text"
                                propsPlaceholder="Nom"
                                propsError={errors.lastName}
                                propsRegister={register("lastName")}
                            />
                            <InputField
                                propsLabel="Date de naissance"
                                propsId="birthDate"
                                propsType="date"
                                propsError={errors.birthDate}
                                propsRegister={register("birthDate")}
                            />
                            <button
                                type="submit"
                                className="btn bg-[#F28C28] hover:bg-[#5B8DB8] w-full mt-3.75"
                                disabled={isSubmitting}
                            >
                                {isSubmitting && (
                                    <span className="loading loading-spinner loading-sm" />
                                )}
                                S'inscrire
                            </button>
                            {signupMutation.isError && (
                                <div className="text-error text-sm mt-1 text-center">
                                    {getAuthErrorMessage(
                                        signupMutation.error,
                                        "signup",
                                    )}
                                </div>
                            )}
                        </form>
                        <Link to="/signin" className="text-center">
                            Déjà inscrit? / Se connecter
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
