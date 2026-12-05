import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';

import { User } from './entities/user.entity.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { JwtStrategy } from './jwt.strategy.js';

@Module({
    imports: [
        TypeOrmModule.forFeature([User]),

        PassportModule,

        JwtModule.register({
            secret: 'MY_SECRET_KEY',
            signOptions: { expiresIn: '1d' }
        })
    ],

    controllers: [AuthController],
    providers: [AuthService, JwtStrategy]
})
export class AuthModule {}