import { Link } from "react-router";
import z from "zod";
import InputField from "../../components/ui/InputField";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignin } from "../../hooks/use-auth.service";
import { getAuthErrorMessage } from "../../utils/auth-error-message";

const schema = z.object({
    email: z
        .string()
        .min(1, "Une adresse mail est requise")
        .pipe(z.email({ error: "Email invalide" })),
    password: z.string().min(1, "Le mot de passe est requis"),
});

export type SigninFormData = z.infer<typeof schema>;

export default function SigninPage() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm({ resolver: zodResolver(schema) });

    const signinMutation = useSignin();

    const onSignin = (data: SigninFormData) => {
        signinMutation.mutate(data, { onError: () => reset() });
    };

    return (
        <>
            {/* h1 en screen reader only, pour l'accessibilité */}
            <h1 className="sr-only">Connexion</h1>
            <div className="min-h-screen flex items-center justify-center">
                <div className="card w-full max-w-sm bg-base-100">
                    <div className="card-body">
                        <img
                            src="/scm-logo.png"
                            alt="Sport Club Manager"
                            className="mx-auto size-24 mb-10"
                        />
                        <form
                            onSubmit={handleSubmit(onSignin)}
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
                            <button
                                type="submit"
                                className="btn bg-[#F28C28] hover:bg-[#5B8DB8] w-full mt-3.75"
                                disabled={isSubmitting}
                            >
                                {isSubmitting && (
                                    <span className="loading loading-spinner loading-sm" />
                                )}
                                Se connecter
                            </button>
                            {signinMutation.isError && (
                                <div className="text-error text-sm mt-1 text-center">
                                    {getAuthErrorMessage(
                                        signinMutation.error,
                                        "signin",
                                    )}
                                </div>
                            )}
                        </form>
                        <Link to="/signup" className="text-center">
                            Pas encore inscrit?
                        </Link>
                        <Link to="/forgotpassword" className="text-center">
                            Mot de passe oublié?
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
