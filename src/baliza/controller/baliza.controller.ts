import { Body, Controller, Delete, Get, Logger, Param, ParseIntPipe, Post, Query } from "@nestjs/common";
import { Baliza } from "../entity/baliza.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateBaliza } from "../dto/create-baliza.entry";

@Controller('baliza')
export class BalizaController {

    private logger = new Logger('BALIZA-CONTROLLER')    

    constructor(
        @InjectRepository(Baliza)
        private balizaRepo: Repository<Baliza>,
    ) {}

    @Post('status')
    async createStatus(  ) {
        this.logger.log('CREATE-STATUS-ROUTE: ')
    }

    @Post('create')
    async createBaliza(@Body() entry: CreateBaliza ) {
        this.logger.log('CREATE-BALIZA-ROUTE: ')
        const result = await this.balizaRepo.save(entry)
        return result.id 
    }

    @Get('find-many')
    async findMany( @Query() entry: { page?: string, perPage?: string } ) {
        this.logger.log('FINDMANY-BALIZA-ROUTE: ')
        let page = 1
        let perPage = 10

        if (entry.page) page = parseInt(entry.page);
        if (entry.perPage) perPage = parseInt(entry.perPage);
        
        const result = await this.balizaRepo.find({ skip: page, take: perPage })
        return result
    }

    @Get('find-one/:id')
    async findOne( @Param('id', ParseIntPipe) id: number ) {
        this.logger.log('FINDONE-BALIZA-ROUTE: ')
        const result = await this.balizaRepo.findOneBy({id: id})
        return result
    }

    @Delete('delete/:id')
        async deleteBaliza( @Param('id', ParseIntPipe) id: number ) {
            this.logger.log('DELETE-ROUTE: ')
            const result = await this.balizaRepo.delete({id: id})
            return result
        }
}