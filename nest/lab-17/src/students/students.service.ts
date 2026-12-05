import {
    Injectable,
    NotFoundException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Student } from './entities/student.entity.js';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';

@Injectable()
export class StudentsService {

  constructor(
    @InjectRepository(Student)
    private studentRepository : Repository<Student>
  ){}


  create(data: CreateStudentDto) {
   const student = this.studentRepository.create(data);
   return this.studentRepository.save(student);
  }

  findAll() {
    return this.studentRepository.find();
  }

  async findOne(id: number) {
   const student  = await this.studentRepository.findOneBy({StudentID:id});

   if(!student){
    throw new NotFoundException("Student not found");
   }

   return student;
  }

  async update(id: number, data: UpdateStudentDto) {
    
    const student = await this.findOne(id);

    Object.assign(student,data);

    return this.studentRepository.save(student);
  }

  async remove(id: number) {
    const student = await this.findOne(id);

    await this.studentRepository.remove(student);

    return{
      message: 'student deleted successfully'
    };

  }
}
