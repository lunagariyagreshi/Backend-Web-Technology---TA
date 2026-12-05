import { Controller ,Get, Post, Put,Delete, Param} from '@nestjs/common';

@Controller('faculty')
export class FacultyController {
    @Get()
    findall(){
        return "Get all faculties.";
    }

    @Get(':id')
    getbyid(@Param('id') id:String){
        return `Faculty with id ${id} fatched.`;
    }

    @Post()
    add(){
        return 'Faculty added';
    }

    @Put(':id')
    edit(@Param('id') id:String){
        return `Faculty with id ${id} is updated`;
    }

    @Delete(':id')
    deletefaculty(@Param('id') id:String){
        return `Faculty with id ${id} is deleted`;
    }
}
