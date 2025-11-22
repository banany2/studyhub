import {Controller, Post, Get, Body, Delete, Param} from '@nestjs/common';
import { AssignmentsService } from './assignments.service';

@Controller('assignments')
export class AssignmentsController {
    constructor(private service: AssignmentsService) {}

    @Post()
    create(@Body() dto: any) {
        return this.service.create(dto);
    }

    @Delete(":id")
    remove(@Param("id") id: number) {
        return this.service.remove(id);
    }


    @Get()
    findAll() {
        return this.service.findAll();
    }
}
