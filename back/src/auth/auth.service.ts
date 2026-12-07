import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { CookieOptions, Response } from 'express';
import { TokenPayload } from 'src/utils/interfaces/payload.token';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async createToken(
    payload: Record<string, string | number>,
    expiresIn: number,
    secret: string,
  ): Promise<string> {
    const token = await this.jwtService.signAsync(payload, {
      algorithm: 'HS256',
      expiresIn,
      secret,
    });

    return token;
  }

  async verifyToken(token: string, secret: string): Promise<TokenPayload> {
    return await this.jwtService.verifyAsync(token, {
      algorithms: ['HS256'],
      secret,
    });
  }

  async hashPassword(clearPassword: string): Promise<string> {
    return await argon2.hash(clearPassword);
  }

  async verifyPassword(
    hashedPassword: string,
    clearPassword: string,
  ): Promise<boolean> {
    return await argon2.verify(hashedPassword, clearPassword);
  }

  insertIntoCookie(
    response: Response,
    payload: string,
    name: string,
    options: CookieOptions,
  ): void {
    response.cookie(name, payload, options);
  }
}
