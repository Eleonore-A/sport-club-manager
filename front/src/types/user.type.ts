export interface UserResponse {
    firstName: string;
    email: string;
    role: Role;
}

export interface User extends UserResponse {
    lastName: string;
    birthDate: string | Date;
    password: string;
}

export type Role = "FOLLOWER" | "PLAYER" | "COACH";
