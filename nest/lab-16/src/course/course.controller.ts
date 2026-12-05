import { Controller, Get,Put, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Controller('course')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}
// COURSE CRUD
    @Get()
    findAll() {
        return this.courseService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.courseService.findOne(+id);
    }

    @Post()
    create(@Body() data: CreateCourseDto) {
        return this.courseService.create(data);
    }

    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() data: UpdateCourseDto
    ) {
        return this.courseService.update(+id, data);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.courseService.remove(+id);
    }
}

