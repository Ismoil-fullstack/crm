import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsPhoneNumber, IsString, MinLength } from "class-validator";

export class LoginDto {
    @ApiProperty({example: "+998332507985"})
    @IsString()
    @IsPhoneNumber("UZ")
    @IsNotEmpty()
    phone: string

    @ApiProperty({example: "123456"})
    @IsString()
    @MinLength(6)
    password: string
}