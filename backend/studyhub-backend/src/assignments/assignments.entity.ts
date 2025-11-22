import {Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany} from 'typeorm';
import { Course } from '../courses/course.entity';
import { Grade } from "../grade/grade.entity";
import {Submission} from "../submission.entity/submission.entity";

@Entity()
export class Assignment {
    @PrimaryGeneratedColumn()
    id: number;

    @OneToMany(() => Grade, g => g.assignment)
    grades: Grade[];

    @Column()
    title: string;

    @Column()
    deadline: string;

    @OneToMany(() => Submission, (s) => s.assignment)
    submissions: Submission[];

    @ManyToOne(() => Course, (course) => course.assignments, { onDelete: 'CASCADE' })
    course: Course;
}
