import { Controller, Put,Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Controller('books')
export class BooksController {
  constructor(private readonly bookService: BooksService) {}

  @Get()
    findAll() {
        return this.bookService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.bookService.findOne(+id);
    }

    @Post()
    create(@Body() data: CreateBookDto) {
        return this.bookService.create(data);
    }

    @Put(':id')
    update(
        @Param('id') id: string,
        @Body() data: UpdateBookDto
    ) {
        return this.bookService.update(+id, data);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.bookService.remove(+id);
    }
}
