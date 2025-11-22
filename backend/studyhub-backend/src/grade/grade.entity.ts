import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from '../users/user.entity';
import { Assignment } from "../assignments/assignments.entity";
import { Course } from '../courses/course.entity';

@Entity()
export class Grade {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    value: number;

    @ManyToOne(() => User, user => user.grades)
    student: User;

    @ManyToOne(() => Assignment, a => a.grades)
    assignment: Assignment;

    @ManyToOne(() => Course)
    course: Course;

    @Column()
    teacherId: number;
}
