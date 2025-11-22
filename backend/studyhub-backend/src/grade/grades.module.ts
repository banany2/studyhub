import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Grade } from "./grade.entity";
import { GradesService } from "./grades.service";
import { GradesController } from "./grades.controller";
import { User } from "../users/user.entity";
import { Assignment } from "../assignments/assignments.entity";
import { Course } from "../courses/course.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([
            Grade,
            User,
            Assignment,
            Course
        ])
    ],
    controllers: [GradesController],
    providers: [GradesService],
})
export class GradesModule {}
