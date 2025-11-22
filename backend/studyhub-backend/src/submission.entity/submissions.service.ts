import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Submission } from './submission.entity';
import { User } from '../users/user.entity';
import { Assignment } from '../assignments/assignments.entity';

@Injectable()
export class SubmissionsService {
    constructor(
        @InjectRepository(Submission) private repo: Repository<Submission>,
        @InjectRepository(User) private usersRepo: Repository<User>,
        @InjectRepository(Assignment) private assignmentsRepo: Repository<Assignment>,
    ) {}

    async submit(dto: { studentId: number; answerText: any; fileUrl: string | null; assignmentId: number }) {
        const assignment = await this.assignmentsRepo.findOne({
            where: { id: dto.assignmentId },
        });

        const student = await this.usersRepo.findOne({
            where: { id: dto.studentId },
        });

        if (!assignment) throw new Error("Assignment not found");
        if (!student) throw new Error("Student not found");

        const submission = this.repo.create({
            assignment,
            student,
            answerText: dto.answerText,
            fileUrl: dto.fileUrl ?? undefined,
            checked: false,
            grade: null,
        });

        return this.repo.save(submission);
    }

    async teacherSubmissions(teacherId: number) {
        return this.repo.find({
            where: { assignment: { course: { teacher: { id: teacherId } } } },
            relations: ["student", "assignment", "assignment.course"],
        });
    }

    async gradeSubmission(id: number, grade: number) {
        const sub = await this.repo.findOne({ where: { id } });

        if (!sub) throw new Error("Submission not found");

        sub.grade = grade;
        sub.checked = true;

        return this.repo.save(sub);
    }

    async getStudentSubmissions(studentId: number) {
        return this.repo.find({
            where: { student: { id: studentId } },
            relations: ["assignment", "assignment.course"]
        });
    }
}
