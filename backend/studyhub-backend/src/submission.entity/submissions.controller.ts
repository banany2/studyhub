import {
    Controller,
    Get,
    Post,
    Param,
    Body,
    UseInterceptors,
    UploadedFile
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { SubmissionsService } from './submissions.service';

@Controller('submissions')
export class SubmissionsController {
    constructor(private service: SubmissionsService) {}

    @Post()
    @UseInterceptors(FileInterceptor('file', {
        storage: diskStorage({
            destination: './uploads',
            filename: (req, file, cb) => {
                const unique = Date.now() + '-' + file.originalname;
                cb(null, unique);
            }
        })
    }))
    submit(
        @UploadedFile() file: Express.Multer.File,
        @Body() body: any
    ) {
        return this.service.submit({
            assignmentId: Number(body.assignmentId),
            studentId: Number(body.studentId),
            answerText: body.answerText,
            fileUrl: file ? `/uploads/${file.filename}` : null
        });
    }

    @Get('teacher/:id')
    getForTeacher(@Param('id') id: string) {
        return this.service.teacherSubmissions(Number(id));
    }

    @Get('student/:id')
    getForStudent(@Param('id') id: string) {
        return this.service.getStudentSubmissions(Number(id));
    }

    @Post(':id/grade')
    grade(
        @Param('id') id: string,
        @Body() body: { grade: number }
    ) {
        return this.service.gradeSubmission(Number(id), body.grade);
    }

    
}
