import { Controller, Get, Post, Put, Delete,Param } from '@nestjs/common';
import { StudentService } from './student.service';

@Controller('student')
export class StudentController {

//   This is called Dependency Injection.
// - NestJS automatically creates an instance of StudentService.
// - The controller receives that instance through its constructor.
// - We can call service methods using this.studentService.

    constructor(private studentService :StudentService) {}

    @Get()
    findAll() {
        return this.studentService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.studentService.findOne(Number(id));
    }

    @Post()
    insert() {
        return this.studentService.insert();
    }

    @Put(':id')
    update(@Param('id') id: string) {
        return this.studentService.update(Number(id));
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.studentService.delete(Number(id));
    }
}
