import { Injectable } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CourseService {
 
    courses = [
        { id: 1, name: 'BTech', duration: 4, fees: 80000 },
        { id: 2, name: 'MCA', duration: 2, fees: 60000 }
    ];

    findAll() {
        return this.courses;
    }

    findOne(id: number) {
        return this.courses.find(c => c.id === id);
    }

    create(data: CreateCourseDto) {
        this.courses.push(data);
        return data;
    }

    update(id: number, data: UpdateCourseDto) {
        const course = this.courses.find(c => c.id === id);

        if (course) {
            Object.assign(course, data);
            return course;
        }

        return 'Course not found';
    }

    remove(id: number) {
        const index = this.courses.findIndex(c => c.id === id);

        if (index === -1) {
            return 'Course not found';
        }

        return this.courses.splice(index, 1);
    }
}
