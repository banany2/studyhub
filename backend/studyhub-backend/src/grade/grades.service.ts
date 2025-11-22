import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Grade } from './grade.entity';
import { User } from '../users/user.entity';
import { Assignment } from "../assignments/assignments.entity";
import { Course } from '../courses/course.entity';

@Injectable()
export class GradesService {
    constructor(
        @InjectRepository(Grade) private repo: Repository<Grade>,
        @InjectRepository(User) private usersRepo: Repository<User>,
        @InjectRepository(Assignment) private assignRepo: Repository<Assignment>,
        @InjectRepository(Course) private coursesRepo: Repository<Course>,
    ) {}

    findForTeacher(teacherId: number) {
        return this.repo.find({
            where: { teacherId },
            relations: ['student', 'assignment', 'course']
        });
    }

    async create(dto: any) {
        const student = await this.usersRepo.findOne({ where: { id: dto.studentId } });
        const assignment = await this.assignRepo.findOne({ where: { id: dto.assignmentId } });

        if (!student) throw new Error("Student not found");
        if (!assignment) throw new Error("Assignment not found");

        const grade = this.repo.create({
            value: dto.value,
            student,
            assignment,
            course: assignment.course,
            teacherId: dto.teacherId
        });

        return this.repo.save(grade);
    }

}
