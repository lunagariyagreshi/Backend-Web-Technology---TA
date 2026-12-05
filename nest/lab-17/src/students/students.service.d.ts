import { Repository } from 'typeorm';
import { Student } from './entities/student.entity';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
export declare class StudentsService {
    private studentRepository;
    constructor(studentRepository: Repository<Student>);
    create(data: CreateStudentDto): Promise<Student>;
    findAll(): Promise<Student[]>;
    findOne(id: number): Promise<Student>;
    update(id: number, data: UpdateStudentDto): Promise<Student>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
