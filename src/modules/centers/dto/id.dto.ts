import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsPositive } from "class-validator";
import { Type } from "class-transformer";

export class IdDto {
    @ApiProperty()
    @Type(() => Number)
    @IsNumber()
    @IsPositive()
    id: number
}