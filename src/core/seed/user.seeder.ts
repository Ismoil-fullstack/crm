import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service.js";
import { Roles } from "../../generated/prisma/enums.js";
import argon from "argon2";

@Injectable()
export class UserSeeder implements OnModuleInit {
    constructor(private prisma: PrismaService) {}

    async onModuleInit() {
        const existSuperadmin = await this.prisma.staff.findFirst({
            where: {
                phone: "+998332507985"
            }
        });

        const hashPassword = await argon.hash("123456");

        if (existSuperadmin) {
            Logger.log("Superadmin already exists!");
        } else {
            await this.prisma.staff.create({
                data: {
                    branch_id: null,
                    fullname: "Ismoil",
                    phone: "+998332507985",
                    email: "ismoilwebdev@gmail.com",
                    password: hashPassword,
                    birthdate: new Date("2009-07-17"),
                    role: Roles.superadmin
                }
            })

            Logger.log("Superadmin created");
        }
    }
}