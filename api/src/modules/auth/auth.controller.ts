import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CurrentUser } from './decorators/current-user.decorator';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import type {
  AuthenticatedUser,
  AuthResponse,
} from './interfaces/auth-response.interface';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Public route: creates a new CLIENTE user and returns a signed JWT
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  register(@Body() registerData: RegisterDto): Promise<AuthResponse> {
    return this.authService.register(registerData);
  }

  // Public route: validates credentials and returns a signed JWT
  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() loginData: LoginDto): Promise<AuthResponse> {
    return this.authService.login(loginData);
  }

  // Protected route: JwtAuthGuard validates the token and @CurrentUser() injects the safe user object
  @Get('me')
  @UseGuards(JwtAuthGuard)
  getAuthenticatedUser(
    @CurrentUser() authenticatedUser: AuthenticatedUser,
  ): AuthenticatedUser {
    return authenticatedUser;
  }
}
