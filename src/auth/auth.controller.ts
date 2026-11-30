
import {
  Body,
  Controller,
  Post,
  Get,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import { JwtService } from '@nestjs/jwt';

import { AuthService } from './auth.service.js';
import { Public } from './decorators/public.decorator.js';

import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
  ) {}

  // Register - Public
  @Public()
  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  // Login - Public
  @Public()
  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(
      loginDto.email,
      loginDto.password,
    );
  }

  // Refresh tokens - Public
  @Public()
  @Post('refresh')
  async refresh(@Body() dto: RefreshTokenDto) {
    try {
      const payload = await this.jwtService.verifyAsync(
        dto.refresh_token,
        {
          secret: process.env.JWT_REFRESH_SECRET,
        },
      );

      return this.authService.refreshTokens(
        payload.sub,
        dto.refresh_token,
      );
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  // Logout - Protected (uses access token)
  @Post('logout')
  logout(@Req() req: Request) {
    const user = req.user as { id: string };

    return this.authService.logout(user.id);
  }

  // Get current authenticated user - Protected
  @Get('me')
  getMe(@Req() req: Request) {
    return req.user;
  }
}
