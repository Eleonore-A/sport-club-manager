import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserResponse } from "../types/user.type";

type AuthState = {
    user: UserResponse | null;
    accessToken: string | null;
    setUser: (user: UserResponse | null) => void;
    setAccessToken: (token: string | null) => void;
    clearAuth: () => void;
};

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            accessToken: null,

            setUser: (user) => set({ user }),
            setAccessToken: (token) => set({ accessToken: token }),
            clearAuth: () => set({ user: null, accessToken: null }),
        }),
        { name: "auth-storage" },
    ),
);
//accessToken persistant car l'application ne contient pas de données critiques (bancaires, opinions...) et il a une durée de vie courte. le refreshToken plus sensible est dans un cookie httpOnly et secure. sinon, on peut mettre l'option de persist "partialize" pour ne persister que user, l'accessToken ne survivrait pas au rechargement.
//Autre possibiltié: ne rien persister et faire appel au refresh à chaque rechargement dans les private routes.
