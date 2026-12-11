import { Injectable, NotFoundException } from '@nestjs/common';
import argon from "argon2";
import { PrismaService } from '../../core/database/prisma.service.js';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/auth.dto.js';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService
    ) {}

    async login(payload: LoginDto) {
        const { phone, password } = payload;

        const existingStaff = await this.prisma.staff.findUnique({
            where: {
                phone: phone
            }
        });

        if (!existingStaff) {
            throw new NotFoundException("Staff not found with this phone or password");
        }

        const passw = await argon.verify(existingStaff.password, password);

        if (!passw) {
            throw new NotFoundException("Staff not found with this phone or password");
        }

        return {
            success: true,
            message: "You are login",
            accessToken: this.jwtService.sign(existingStaff, {secret: process.env.JWT_SECRET}),
            refreshToken: this.jwtService.sign(existingStaff, {secret: process.env.JWT_SECRET})
        }
    }
}
