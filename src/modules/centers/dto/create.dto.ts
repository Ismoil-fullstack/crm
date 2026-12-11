import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsPhoneNumber, IsString, MinLength } from "class-validator";

export class CreateCenterDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    name: string

    @ApiProperty()
    @IsString()
    @IsPhoneNumber('UZ')
    phone: string

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    password: string
}