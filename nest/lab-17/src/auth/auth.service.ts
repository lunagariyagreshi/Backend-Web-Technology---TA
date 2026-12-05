import {
    Injectable,
    ConflictException,
    UnauthorizedException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { User } from './entities/user.entity.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

// forgot password
import { NotFoundException, BadRequestException } from '@nestjs/common';
import { randomBytes, createHash } from 'crypto';
import { ForgotPasswordDto } from './dto/forgot_password.dto.js';
import { ResetPasswordDto } from './dto/reset_password.dto.js';

@Injectable()
export class AuthService {

    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,

        private jwtService: JwtService
    ) {}

    // REGISTER
    async register(data: RegisterDto) {
        const existingUser = await this.userRepository.findOneBy({
            email: data.email
        });

        if (existingUser) {
            throw new ConflictException('Email already registered');
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);

        const user = this.userRepository.create({
            name: data.name,
            email: data.email,
            password: hashedPassword
        });

        const savedUser = await this.userRepository.save(user);

        const token = this.jwtService.sign({
            sub: savedUser.id,
            email: savedUser.email
        });

        return {
            message: 'Registration successful',
            access_token: token,
            user: {
                id: savedUser.id,
                name: savedUser.name,
                email: savedUser.email
            }
        };
    }

    // LOGIN
    async login(data: LoginDto) {
        const user = await this.userRepository.findOneBy({
            email: data.email
        });

        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const isPasswordValid = await bcrypt.compare(
            data.password,
            user.password
        );

        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const token = this.jwtService.sign({
            sub: user.id,
            email: user.email
        });

        return {
            message: 'Login successful',
            access_token: token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        };
    }

    //forgot password

    // FORGOT PASSWORD
async forgotPassword(data: ForgotPasswordDto) {
    const user = await this.userRepository.findOneBy({
        email: data.email
    });

    if (!user) {
        throw new NotFoundException('User not found');
    }

    // Generate random reset token
    const resetToken = randomBytes(32).toString('hex');

    // Store hashed token in database
    user.resetPasswordToken = createHash('sha256')
        .update(resetToken)
        .digest('hex');

    // Token expires after 15 minutes
    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);

    await this.userRepository.save(user);

    return {
        message: 'Password reset token generated successfully',
        resetToken: resetToken
    };
}

// RESET PASSWORD
async resetPassword(data: ResetPasswordDto) {
    // Hash the received token
    const hashedToken = createHash('sha256')
        .update(data.token)
        .digest('hex');

    // Find user using hashed token
    const user = await this.userRepository.findOneBy({
        resetPasswordToken: hashedToken
    });

    if (!user) {
        throw new BadRequestException('Invalid reset token');
    }

    // Check token expiry
    if (!user.resetPasswordExpires ||
        user.resetPasswordExpires < new Date()) {
        throw new BadRequestException('Reset token has expired');
    }

    // Hash and update new password
    user.password = await bcrypt.hash(data.newPassword, 10);

    // Clear reset token after successful reset
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;

    await this.userRepository.save(user);

    return {
        message: 'Password reset successfully'
    };
}
}