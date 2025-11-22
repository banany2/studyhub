import { IsEmail, IsNotEmpty, MinLength, IsString, IsOptional } from 'class-validator';

export class CreateUserDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsEmail({}, { message: 'Invalid email format' })
    email: string;

    @MinLength(4, { message: 'Password must be at least 4 characters' })
    password: string;

    @IsOptional()
    @IsString()
    role?: string; // STUDENT / TEACHER
}
