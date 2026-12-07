// import axios from "axios";
import type { AuthResponse, SignupData } from "../types/auth.type";
import type { SigninFormData } from "../pages/auth/signin.page";
// import type { Role } from "../types/user.type";
import { api } from "../utils/axios-client";

export async function signup(signupData: SignupData): Promise<AuthResponse> {
    const { data } = await api.post("auth/signup", signupData);

    // const role: Role = "FOLLOWER";
    // const data = {
    //     user: {
    //         firstName: signupData.firstName,
    //         email: signupData.email,
    //         role: role,
    //     },
    //     token: {
    //         accessToken: "zarzgerrzhgiahjnzeouifa.oieziuhfuinezNUP",
    //     },
    // };

    return data;
}

export async function signin(
    signinData: SigninFormData,
): Promise<AuthResponse> {
    const { data } = await api.post("auth/signin", signinData);

    // const role: Role = "FOLLOWER";
    // const data = {
    //     user: {
    //         firstName: "TestName",
    //         email: signinData.email,
    //         role: role,
    //     },
    //     token: { accessToken: "eraregrethrthzrthezgjjer.hjytergsqhtrj" },
    // };

    return data;
}

export async function refresh(): Promise<AuthResponse> {
    const { data } = await api.get("auth/refresh");
    return data;
}
