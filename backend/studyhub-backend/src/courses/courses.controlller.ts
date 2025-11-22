import {Controller, Get, Post, Body, Delete, Param} from '@nestjs/common';
import { CoursesService } from './courses.service';

@Controller('courses')
export class CoursesController {
    constructor(private service: CoursesService) {}

    @Post()
    create(@Body() dto: any) {
        return this.service.create(dto);
    }

    @Get()
    findAll() {
        return this.service.findAll();
    }

    @Delete(":id")
    remove(@Param("id") id: number) {
        return this.service.remove(id);
    }

}
