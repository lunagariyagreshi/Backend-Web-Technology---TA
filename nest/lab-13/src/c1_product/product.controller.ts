import { Controller, Get, Put, Delete, Post, Param } from '@nestjs/common';

@Controller('product')
export class ProductController {
    @Get()
    findall(){
        return 'AllProducts fatched.';
    }

    @Get(':id')
    getbyid(@Param('id') id:String){
        return `Product with id ${id} fatched`;
    }

    @Post()
    add(){
        return `Product added`;
    }

    @Put(':id')
    update(@Param('id') id:String){
        return `Product with id ${id} is updated`;
    }

    @Delete(':id')
    delete(@Param('id') id:String){
        return `Product with id ${id} is deleted`;
    }
}
