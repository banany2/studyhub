import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsersModule } from "./users/users.module";
import { CoursesModule } from "./courses/courses.module";
import { AssignmentsModule } from "./assignments/assignments.module";
import {SubmissionsModule} from "./submission.entity/submissions.module";
import {GradesModule} from "./grade/grades.module";
import {UploadModule} from "./upload/upload.module";
import {ServeStaticModule} from "@nestjs/serve-static";
import { join } from 'path';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),
    UploadModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3308,
      username: 'root',
      password: '1234',
      database: 'studyhub',
      autoLoadEntities: true,
      synchronize: true,
    }),
      UsersModule,
      CoursesModule,
      AssignmentsModule,
      SubmissionsModule,
      GradesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
