import axios from "axios";

type AuthContext = "signup" | "signin";

const DEFAULT_MESSAGE = "Une erreur est survenue. Réessayez plus tard.";
const NETWORK_MESSAGE =
    "Impossible de joindre le serveur. Réessayez plus tard.";

export function getAuthErrorMessage(
    error: unknown,
    context: AuthContext,
): string {
    // Ce n'est pas une erreur de requête (bug dans le code, par exemple)
    if (!axios.isAxiosError(error)) return DEFAULT_MESSAGE;

    // La requête est partie mais aucune réponse n'est revenue (back arrêté, réseau coupé...)
    if (!error.response) return NETWORK_MESSAGE;

    const status = error.response.status;

    if (context === "signup" && status === 409) {
        return "Un compte existe déjà avec cet email.";
        //On accepte de donner cette information donc on met en place un rate limiter dans axios-client.ts (sur les erreurs 429)
    }
    if (context === "signin" && status === 401) {
        return "Email ou mot de passe incorrect.";
    }
    if (status === 400) {
        return "Certaines informations sont invalides. Vérifiez le formulaire.";
    }
    if (status === 429) {
        return "Trop de tentatives. Réessayez dans une minute";
    }

    return DEFAULT_MESSAGE;
}
