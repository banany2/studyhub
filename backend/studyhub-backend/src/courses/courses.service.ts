import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from "./course.entity";
import { User } from '../users/user.entity';

@Injectable()
export class CoursesService {
    constructor(
        @InjectRepository(Course) private repo: Repository<Course>,
        @InjectRepository(User) private usersRepo: Repository<User>,
    ) {}

    async create(dto: any) {
        if (!dto.title || !dto.teacherId) {
            throw new Error('Title and teacherId are required');
        }

        const teacher = await this.usersRepo.findOne({
            where: { id: dto.teacherId },
        });

        if (!teacher) {
            throw new Error(`Teacher with ID ${dto.teacherId} not found`);
        }

        const course = this.repo.create({
            title: dto.title,
            description: dto.description || "",
            color: dto.color || "blue",
            teacher,
        });

        return this.repo.save(course);
    }

    async remove(id: number) {
        return this.repo.delete(id);
    }


    findAll() {
        return this.repo.find({
            relations: ['teacher', 'assignments'],
        });
    }
}
