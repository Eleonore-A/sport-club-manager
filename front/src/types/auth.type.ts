import type { SignupFormData } from "../pages/auth/signup.page";
import type { UserResponse } from "./user.type";

export interface AuthResponse {
    user: UserResponse;
    accessToken: string;
}

export type SignupData = Omit<SignupFormData, "passwordConfirm">;
