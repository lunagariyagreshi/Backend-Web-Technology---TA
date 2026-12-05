
// 1. Create a student controller with helloWorld method which returns “hello world”

// import { Controller, Get } from '@nestjs/common';

// @Controller('student')
// export class StudentController {

//     @Get()
//         helloWorld(){
//             return "Hello World !!";
//         }
    
// }


//2.Create a student controller with findAll, findOne, insert, update and delete method and return appropriate string, make sure you use relevant HTTP methods.

import { Controller, Get , Post, Put, Delete, Param} from '@nestjs/common';

@Controller('student')
export class StudentController {

    // Find all students
    @Get()
    findAll(){
        return 'Display all students';
    }

    // Find student by ID
    @Get(':id')
    findOne(@Param('id') id:string){
        return 'Student with Id : '+id;
    }

    //Insert student
    @Post()
    insert(){
        return 'Student added';
    }

    //update student
    @Put(':id')
    update(@Param('id') id:String){
        return `Student with id ${id} updated.`;
    }

    //delete student
    @Delete(':id')
    delete(@Param('id') id:String){
        return `Student with id ${id} is deleted`;
    }
}