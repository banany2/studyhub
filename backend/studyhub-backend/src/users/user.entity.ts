import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Course } from '../courses/course.entity';
import { Grade } from "../grade/grade.entity";
import {Submission} from "../submission.entity/submission.entity";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ default: "STUDENT" })
    role: string;

    @OneToMany(() => Grade, g => g.student)
    grades: Grade[];

    @OneToMany(() => Course, (course) => course.teacher)
    courses: Course[];

    @OneToMany(() => Submission, (s) => s.student)
    submissions: Submission[];

}
