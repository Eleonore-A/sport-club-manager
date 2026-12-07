import axios, { type AxiosInstance } from "axios";
import { useAuthStore } from "../stores/auth.store";

const baseURL = `${import.meta.env.VITE_API_URL}/`;

const refreshClient = axios.create({
    baseURL,
    withCredentials: true,
});

async function refreshAccessToken(): Promise<string> {
    const { data } = await refreshClient.get<{ accessToken: string }>(
        "auth/refresh",
    );
    return data.accessToken;
}

function axiosClient(): AxiosInstance {
    const api = axios.create({
        baseURL,
        withCredentials: true,
    });

    api.interceptors.request.use((config) => {
        const { accessToken } = useAuthStore.getState();

        //S'il y a un accessToken dans le store, on l'ajoute dans les Authorizations du Header
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }

        return config;
    });

    //On gère ici les erreurs reçues en réponses
    api.interceptors.response.use(
        //Quand tout se passe bien, on laisse passer la réponse
        (res) => res,

        //Quant il y a rejet (status au dessus de 300)
        async (error) => {
            //Pas authentifié -> token expiré -> essayer refresh
            if (error.response?.status === 401) {
                const originalRequest = error.config;

                // On n'essaie pas de refresh si :
                // - cette requête a déjà été retentée (évite la boucle)
                // - c'est une route d'authentification (signin, signup, refresh)
                if (
                    originalRequest._retry ||
                    originalRequest?.url?.includes("auth/")
                ) {
                    return await Promise.reject(error);
                }
                originalRequest._retry = true;

                try {
                    //Appel au endpoint refresh (cookie HTTPOnly est envoyé automatiquement)
                    const accessToken = await refreshAccessToken();
                    //Mise à jour du store
                    useAuthStore.getState().setAccessToken(accessToken);
                    //On relance la requête qui avait échoué avec le nouveau token
                    originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                    return api(originalRequest);
                } catch (refreshError) {
                    //Echec du refresh, on termine la session
                    useAuthStore.getState().clearAuth();
                    window.location.href = "/signin";
                    return Promise.reject(refreshError);
                }
            }

            return Promise.reject(error);
        },
    );

    return api;
}

export const api = axiosClient();
