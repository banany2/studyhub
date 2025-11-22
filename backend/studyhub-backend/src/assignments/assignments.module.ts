import { Module } from '@nestjs/common';
import { AssignmentsService } from "./assignments.service";
import { AssignmentsController } from "./assignments.controller";
import { TypeOrmModule } from '@nestjs/typeorm';
import { Assignment } from "./assignments.entity";
import { Course } from '../courses/course.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Assignment, Course])],
    providers: [AssignmentsService],
    controllers: [AssignmentsController],
})
export class AssignmentsModule {}
