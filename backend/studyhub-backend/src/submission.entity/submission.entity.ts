import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Assignment } from '../assignments/assignments.entity';
import { User } from '../users/user.entity';

@Entity()
export class Submission {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Assignment, (a) => a.submissions, { onDelete: 'CASCADE' })
    assignment: Assignment;

    @ManyToOne(() => User, (s) => s.submissions)
    student: User;

    @Column()
    answerText: string;

    @Column({ nullable: true })
    fileUrl?: string;

    @Column({ default: false })
    checked: boolean;

    @Column({ type: "int", nullable: true })
    grade: number | null;

}
