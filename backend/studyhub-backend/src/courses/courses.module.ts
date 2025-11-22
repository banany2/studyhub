import { Module } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CoursesController } from "./courses.controlller";
import { TypeOrmModule } from '@nestjs/typeorm';
import { Course } from './course.entity';
import { User } from '../users/user.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Course, User])],
    providers: [CoursesService],
    controllers: [CoursesController],
})
export class CoursesModule {}
