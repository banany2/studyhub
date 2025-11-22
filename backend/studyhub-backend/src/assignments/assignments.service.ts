import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Assignment } from "./assignments.entity";
import { Course } from '../courses/course.entity';

@Injectable()
export class AssignmentsService {
    constructor(
        @InjectRepository(Assignment) private repo: Repository<Assignment>,
        @InjectRepository(Course) private coursesRepo: Repository<Course>,
    ) {}

    async create(dto: any) {
        const course = await this.coursesRepo.findOne({ where: { id: dto.courseId } });

        if (!course) {
            throw new Error(`Course ${dto.courseId} not found`);
        }

        const assignment: Assignment = this.repo.create({
            title: dto.title,
            deadline: dto.deadline,
            course: course as Course,
        });

        return this.repo.save(assignment);
    }

    async remove(id: number) {
        return this.repo.delete(id);
    }


    findAll() {
        return this.repo.find({ relations: ['course'] });
    }
}
