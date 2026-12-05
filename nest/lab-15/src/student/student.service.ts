import { Injectable } from '@nestjs/common';

@Injectable()
export class StudentService {
    findAll() {
        return 'Hello world! This is findall method.';
    }

    findOne(id: number) {
        return 'Hello world! Id is '+id;
    }

    insert() {
        return 'Hello world! This is insert method.';
    }

    update(id: number) {
        return 'Hello world! Data with id '+id+' is updated.';
    }

    delete(id: number) {
        return 'Hello world! data with id '+id+' is deleted.';
    }
}
