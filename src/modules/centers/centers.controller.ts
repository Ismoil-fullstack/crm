import { Body, Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { CentersService } from './centers.service.js';
import { CreateCenterDto } from './dto/create.dto.js';
import { IdDto } from './dto/id.dto.js';
import { AuthGuard } from '../../common/guards/auth-guard.js';
import { ApiBearerAuth } from '@nestjs/swagger';
import { RoleGuard } from '../../common/guards/role-guard.js';
import { Roles } from '../../generated/prisma/enums.js';
import { RolesGuard } from '../../common/decorators/roles.js';

@Controller('centers')
@ApiBearerAuth()
export class CentersController {
    constructor(private readonly centerService: CentersService) {}

    @Post()
    async createCenter(@Body() payload: CreateCenterDto) {
        return this.centerService.createCenter(payload);
    }

    @UseGuards(AuthGuard, RoleGuard)
    @RolesGuard(Roles.superadmin, Roles.admin)
    @Get()
    async getCenters() {
        return this.centerService.getCenters();
    }

    @Get(":id")
    async getOneCenter(@Param() id: IdDto) {
        return this.centerService.getOneCenter(id);
    }

    @Delete(":id")
    async deleteCenter(@Param() id: IdDto) {
        return this.centerService.deleteCenter(id);
    }
}
