import { Injectable } from '@nestjs/common';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  books = [
        { id: 1, name: 'Java Programming', author: 'James', price: 500 },
        { id: 2, name: 'Python Basics', author: 'Guido', price: 400 }
    ];

    findAll() {
        return this.books;
    }

    findOne(id: number) {
        return this.books.find(b => b.id === id);
    }

    create(data: CreateBookDto) {
        this.books.push(data);
        return data;
    }

    update(id: number, data: UpdateBookDto) {
        const book = this.books.find(b => b.id === id);

        if (book) {
            Object.assign(book, data);
            return book;
        }

        return 'Book not found';
    }

    remove(id: number) {
        const index = this.books.findIndex(b => b.id === id);

        if (index === -1) {
            return 'Book not found';
        }

        return this.books.splice(index, 1);
    }
}
