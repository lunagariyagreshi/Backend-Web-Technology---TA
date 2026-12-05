import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentsModule } from './students/students.module.js';
import { AuthModule } from './auth/auth.module.js';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: 'mysql',
            host: 'localhost',
            port: 3306,
            username: 'root',
            password: 'Greshi@123',
            database: 'student_db',
            autoLoadEntities: true,
            synchronize: true
        }),
        StudentsModule,
        AuthModule
    ]
})
export class AppModule {}