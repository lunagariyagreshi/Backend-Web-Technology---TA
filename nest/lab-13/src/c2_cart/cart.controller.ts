import { Controller, Get, Put, Delete, Post, Param } from '@nestjs/common';

@Controller('cart')
export class CartController {
    @Get()
    findall(){
        return 'All cart fatched';
    }

    @Get(':id')
    findbyid(@Param('id') id:String){
        return `cart with id ${id} fatched`;
    }

    @Post()
    add(){
        return 'cart added';
    }

    @Put(':id')
    update(@Param('id') id:String){
        return `cart with id ${id} is updated`;
    }

    @Delete(':id')
    delete(@Param('id') id:String){
        return `Cart with id ${id} is deleted`;
    }
}
