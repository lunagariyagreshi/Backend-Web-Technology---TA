import { Injectable } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';

@Injectable()
export class StudentService {

  students = [
        { id: 1, name: 'Amit', sem: 2, branch: 'cse' },
        { id: 2, name: 'Rahul', sem: 3, branch: 'cs' },
        { id: 3, name: 'Priya', sem: 2, branch: 'IT' }
  ];

  insert(student : CreateStudentDto) {
     this.students.push(student);
     return student;
  }

  findAll() {
    return this.students;
  }

  findOne(id: number) {
    return this.students.find(s => s.id === id);
  }

  update(id: number, data: UpdateStudentDto) {
    
    let student = this.students.find(s => s.id === id);

    if(student){
      Object.assign(student, data);
      return student;
    }

    return 'Student not found';
  }

  delete(id: number) {
    let index = this.students.findIndex(s => s.id === id);

    if(index === -1){
      return 'Student not found';
    }

    return this.students.splice(index, 1);
  }
}
