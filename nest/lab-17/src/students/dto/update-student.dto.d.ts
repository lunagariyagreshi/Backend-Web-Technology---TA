import { CreateStudentDto } from './create-student.dto';
declare const UpdateStudentDto_base: import("@nestjs/mapped-types", { with: { "resolution-mode": "import" } }).MappedType<Partial<CreateStudentDto>>;
export declare class UpdateStudentDto extends UpdateStudentDto_base {
    StudentName?: string;
    StudentAge?: number;
    StudentGender?: string;
    StudentRollNo?: string;
    StudentSemester?: number;
}
export {};
