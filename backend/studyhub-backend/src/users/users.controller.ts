import {Controller, Get, Query, Post, Body, Param, Delete} from '@nestjs/common';
import { UsersService } from './users.service';
import {CreateUserDto} from "./dto/create-user.dto";

@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) {}

    @Get()
    async find(@Query('email') email?: string) {
        if (email) {
            return this.usersService.findByEmail(email);
        }
        return this.usersService.findAll();
    }

    @Post()
    create(@Body() body: CreateUserDto) {
        return this.usersService.create(body);
    }

    @Delete(":id")
    remove(@Param("id") id: number) {
        return this.usersService.remove(id);
    }

}
