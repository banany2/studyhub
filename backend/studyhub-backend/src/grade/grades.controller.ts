import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { GradesService } from './grades.service';

@Controller('grades')
export class GradesController {
    constructor(private service: GradesService) {}

    @Get()
    getGrades(@Query('teacherId') teacherId: number) {
        return this.service.findForTeacher(teacherId);
    }

    @Post()
    createGrade(@Body() body: any) {
        return this.service.create(body);
    }
}
