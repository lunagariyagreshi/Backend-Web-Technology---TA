import { Controller, All, Req , Post, HttpCode, Redirect, Get, Header, Param} from '@nestjs/common';

@Controller('student')
export class StudentController {

    // @All decorater
    @All('details')
    getDetails(@Req() req:Request){
        return {
            message: 'This route handles all HTTP methods',
            method: req.method
        };
    }

    //@HttpCode decorater
    @Post('insert')
    @HttpCode(200)
    add(){
        return 'Student inserted successfully';
    }

    //@Redirect decorater
    @Get('google')
    @Redirect('http://www.google.com', 302)
    getModeForUsageLocation(){
        return;
    }

    //@Header decorater
    @Get('info')
    @Header('Content-Type', 'application/json')
    @Header('X-Custom-Header', 'NestJs')
    getInfo(){
        return{
            name:"Greshi",
            sem:6
        }
    }
    

    //Route wildcards
    @Get('ab*cd')
    getWildcard() {
        return 'Wildcard route matched';
    }

    //Get ID from parameters and print it
    @Get(':id')
    getid(@Param('id') id:String){
        return `student id is ${id}`;
    }

    //Get start and end from parameters and return all prime numbers between that range
    @Get('/prime/:start/:end')
    primenumber(@Param('start') start:string, @Param('end') end:string){

        let s = parseInt(start);
        let e = parseInt(end);

        let primes = [];

        for (let i = s; i <= e; i++) {
            let count = 0;

            if (i < 2)
                continue;

            for (let j = 1; j <= i; j++) {
                if (i % j == 0) {
                    count++;
                }
            }

            if (count == 2) {
                primes.push(i);
            }
        }

        return primes;
    }

    //Get pageNo as parameter and return start and end record number (5 records per page)
    @Get('pagination/:pageNo')
    pagination(@Param('pageNo') pageNo : string){
        
        let page = parseInt(pageNo);

        let start = (page - 1) * 5 + 1;
        let end = page * 5;

        return {
            pageNo: page,
            startRecord: start,
            endRecord: end
        };
    }
}
