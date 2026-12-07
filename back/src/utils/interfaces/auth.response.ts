import type { RoleEnum } from 'prisma/src/generated/prisma/enums';

export interface AuthResponse {
  user: {
    firstName: string;
    email: string;
    role: RoleEnum;
  };
  accessToken: string;
}
