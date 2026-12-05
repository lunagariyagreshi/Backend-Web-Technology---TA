import {
    Controller,
    Post,
    Body,
    Get,
    UseGuards,
    Request
} from '@nestjs/common';

import { AuthGuard } from '@nestjs/passport';

import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

//forgot password
import { ForgotPasswordDto } from './dto/forgot_password.dto.js';
import { ResetPasswordDto } from './dto/reset_password.dto.js';

@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService) {}

    // REGISTER API
    @Post('register')
    register(@Body() data: RegisterDto) {
        return this.authService.register(data);
    }

    // LOGIN API
    @Post('login')
    login(@Body() data: LoginDto) {
        return this.authService.login(data);
    }

    // PROTECTED PROFILE API

// @UseGuards() is used to protect an API route.
// AuthGuard('jwt') checks whether the request contains a valid JWT token.
// If the token is valid, the request is allowed.
// If the token is invalid or missing, it returns 401 Unauthorized.

    @UseGuards(AuthGuard('jwt'))
    @Get('profile')
    profile(@Request() req: { user: { userId: number; email: string } }) {
        return req.user;
    }


    //forgot password
    // FORGOT PASSWORD API
@Post('forgot-password')
forgotPassword(@Body() data: ForgotPasswordDto) {
    return this.authService.forgotPassword(data);
}

// RESET PASSWORD API
@Post('reset-password')
resetPassword(@Body() data: ResetPasswordDto) {
    return this.authService.resetPassword(data);
}
}