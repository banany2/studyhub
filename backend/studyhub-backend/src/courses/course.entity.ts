import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { Assignment } from "../assignments/assignments.entity";

@Entity()
export class Course {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column({ nullable: true })
    description: string;

    @Column({ default: 'blue' })
    color: string;

    @ManyToOne(() => User, (user) => user.courses, { onDelete: 'CASCADE' })
    teacher: User;

    @OneToMany(() => Assignment, (assignment) => assignment.course)
    assignments: Assignment[];
}
