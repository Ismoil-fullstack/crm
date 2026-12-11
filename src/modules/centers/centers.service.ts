import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service.js';
import argon from "argon2";
import { CreateCenterDto } from './dto/create.dto.js';
import { IdDto } from './dto/id.dto.js';

@Injectable()
export class CentersService {
    constructor(private prisma: PrismaService) {}

    async createCenter(payload: CreateCenterDto) {
        let existingCenters = await this.prisma.centers.findFirst({
            where: {
                OR: [
                { name: payload.name },
                { phone: payload.phone },
            ],
            }
        });

        if (existingCenters) {
            throw new ConflictException("This center already exists!");
        }

        const hashPassword = await argon.hash(payload.password);

        await this.prisma.centers.create({
            data: {
                ...payload,
                password: hashPassword
            }
        });

        return {
            success: true,
            message: "Center created successfully!"
        }
    }

    async getCenters() {
        const centers = await this.prisma.centers.findMany({
            select: {
                id: true,
                name: true,
                phone: true,
                created_at: true
            }
        });

        return {
            success: true,
            data: centers
        }
    }

    async getOneCenter(id: IdDto) {
        const center = await this.prisma.centers.findUnique({
            where: {
                id: id.id
            }
        });

        if (!center) {
            throw new NotFoundException("Center not found with this id");
        }

        return {
            success: true,
            data: center
        }
    }

    async deleteCenter(id: IdDto) {
        await this.prisma.centers.delete({
            where: {
                id: id.id
            }
        });

        return {
            success: true,
            message: "Center deleted successfully!"
        }
    }
}
