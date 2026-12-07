import { useMutation, type UseMutationResult } from "@tanstack/react-query";
import { signin, signup } from "../api/auth.api";
import type { AuthResponse, SignupData } from "../types/auth.type";
import { useNavigate } from "react-router";
import type { SigninFormData } from "../pages/auth/signin.page";
import { useAuthStore } from "../stores/auth.store";

export function useSignup(): UseMutationResult<
    AuthResponse,
    Error,
    SignupData
> {
    const userStoreUpdate = useAuthStore((state) => state.setUser);
    const tokenStoreUpdate = useAuthStore((state) => state.setAccessToken);

    const navigate = useNavigate();

    return useMutation<AuthResponse, Error, SignupData>({
        mutationFn: signup, //version longue-> mutationFn: (payload:SignupData): Promise<AuthResponse> => signup(payload)
        onSuccess: (response) => {
            userStoreUpdate(response.user);
            tokenStoreUpdate(response.accessToken);

            navigate("/");
        },
    });
}

export function useSignin(): UseMutationResult<
    AuthResponse,
    Error,
    SigninFormData
> {
    const userStoreUpdate = useAuthStore((state) => state.setUser);
    const tokenStoreUpdate = useAuthStore((state) => state.setAccessToken);

    const navigate = useNavigate();

    return useMutation<AuthResponse, Error, SigninFormData>({
        mutationFn: signin,

        onSuccess: (response) => {
            userStoreUpdate(response.user);
            tokenStoreUpdate(response.accessToken);

            navigate("/");
        },
    });
}
