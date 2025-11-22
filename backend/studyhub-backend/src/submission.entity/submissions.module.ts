import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Submission } from "./submission.entity";
import { SubmissionsService } from "./submissions.service";
import { SubmissionsController } from "./submissions.controller";
import { User } from "../users/user.entity";
import { Assignment } from "../assignments/assignments.entity";

@Module({
    imports: [TypeOrmModule.forFeature([Submission, User, Assignment])],
    controllers: [SubmissionsController],
    providers: [SubmissionsService],
})
export class SubmissionsModule {}
