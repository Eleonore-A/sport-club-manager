import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersService } from 'src/users/users.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { SigninDto } from './dto/signin.dto';
import type { CookieOptions, Request, Response } from 'express';
import { AuthResponse } from 'src/utils/interfaces/auth.response';
import { Throttle } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UsersService,
  ) {}
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('signup')
  async signup(
    @Body() body: CreateUserDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<AuthResponse> {
    //vérification email déjà utilisé (remplcé par le global filter)
    // if (await this.userService.countByEmail(body.email))
    //   throw new ConflictException(
    //     process.env.PROD === 'true' ? '' : 'Email already used',
    //   );

    const hashedPassword = await this.authService.hashPassword(body.password);

    const signupData = {
      ...body,
      password: hashedPassword,
    };

    const newUser = await this.userService.create(signupData);

    const [accessToken, refreshToken] = await this._createConnectionToken(
      newUser.id,
    );

    this._insertRefreshIntoCookie(response, refreshToken);

    return {
      user: {
        firstName: newUser.firstName,
        email: newUser.email,
        role: newUser.role,
      },
      accessToken,
    };
  }

  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('signin')
  @HttpCode(200)
  async signin(
    @Body() body: SigninDto,
    @Res({ passthrough: true }) response: Response,
  ): Promise<AuthResponse> {
    //on cherche si l'utilisateur existe en BDD
    const user = await this.userService.findByEmail(body.email);

    //on compare les mots de passe
    const isPasswordValid = user
      ? await this.authService.verifyPassword(user.password, body.password)
      : false;

    if (!user || !isPasswordValid)
      //même erreur pour mot de passe non valide et utilisateur inexistant pour éviter les attaques par énumération de compte
      throw new UnauthorizedException('Invalid email or password');

    const [accessToken, refreshToken] = await this._createConnectionToken(
      user.id,
    );

    //on insère refreshToken dans le cookie et on l'envoie en réponse
    this._insertRefreshIntoCookie(response, refreshToken);

    return {
      user: {
        firstName: user.firstName,
        email: user.email,
        role: user.role,
      },
      accessToken,
    };
  }

  @Get('refresh')
  async refreshTokens(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ): Promise<{ accessToken: string }> {
    try {
      //on récupère le refreshToken dans les cookies grâce à cookie-parser
      const token = request.cookies['refreshToken'] as string | undefined;
      //on vérifie qu'il existe
      if (!token) throw new UnauthorizedException();

      //on vérifie la validité du refreshToken
      const payload = await this.authService.verifyToken(
        token,
        process.env.REFRESH_SECRET as string,
      );

      //on créée des nouveaux access et refresh tokens
      const [accessToken, refreshToken] = await this._createConnectionToken(
        payload.id,
      );

      //on insère refreshToken dans le cookie et on l'envoie en réponse
      this._insertRefreshIntoCookie(response, refreshToken);

      return { accessToken };
    } catch {
      throw new UnauthorizedException();
    }
  }

  @Post('logout')
  @HttpCode(204)
  logout(@Res({ passthrough: true }) response: Response): void {
    response.clearCookie('refreshToken', this._refreshCookieOptions());
  }

  private async _createConnectionToken(id: number): Promise<[string, string]> {
    const accessToken = await this.authService.createToken(
      { id },
      process.env.PROD === 'true'
        ? (process.env.ACCESS_EXPIRE as any)
        : process.env.ACCESS_EXPIRE_DEV,
      process.env.ACCESS_SECRET as string,
    );

    const refreshToken = await this.authService.createToken(
      { id },
      process.env.REFRESH_EXPIRE as any,
      process.env.REFRESH_SECRET as string,
    );

    return [accessToken, refreshToken];
  }

  private _refreshCookieOptions(): CookieOptions {
    return {
      httpOnly: true,
      path: '/auth/refresh',
      sameSite: 'strict',
      secure: process.env.PROD === 'true' ? true : false,
    };
  }

  private _insertRefreshIntoCookie(response: Response, refreshToken: string) {
    this.authService.insertIntoCookie(response, refreshToken, 'refreshToken', {
      ...this._refreshCookieOptions(),
      maxAge: Number(process.env.REFRESH_COOKIE_MAX_AGE),
    });
  }
}
