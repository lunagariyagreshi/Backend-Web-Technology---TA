import { PartialType } from '@nestjs/mapped-types';
import { CreateStudentDto } from './create-student.dto.js';

export class UpdateStudentDto extends PartialType(CreateStudentDto) {
    StudentName?: string;
    StudentAge?: number;
    StudentGender?: string;
    StudentRollNo?: string;
    StudentSemester?: number;
}
