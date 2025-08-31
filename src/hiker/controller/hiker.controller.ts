import { Body, Controller, Delete, Get, Logger, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateHikerEntry } from "../dto/create-hiker";
import { Hiker } from "../entity/hiker.entity";

@Controller('hiker')
export class HikerController {
    constructor(
        @InjectRepository(Hiker)
        private hikerRepo: Repository<Hiker>,
    )   {}

    private logger = new Logger('HIKER-CONTROLLER')
    
    @Post('create')
    async createHiker( @Body() entry: CreateHikerEntry ) {
        this.logger.log('CREATE-ROUTE: ', entry.email)
        const result = await this.hikerRepo.save(entry)
        return result.id
    }
    
    @Get('find/:id')
    async getHikerById( @Param('id', ParseIntPipe) id: number ) {
        this.logger.log('FINDBYID-ROUTE: ', id)
        const result = await this.hikerRepo.findOneBy({id: id})
        return result
    }

    @Get('findmany')
    async getManyHikers ( @Query() entry: { page?: string, perPage?: string }) {
        this.logger.log('FINDMANY-ROUTE: ')
        let page = 1
        let perPage = 10

        if (entry.page) page = parseInt(entry.page);
        if (entry.perPage) perPage = parseInt(entry.perPage);
        
        const result = await this.hikerRepo.find({ skip: page, take: perPage })
        return result
    }
       
    @Delete('delete/:id')
    async deleteHiker( @Param('id', ParseIntPipe) id: number ) {
        this.logger.log('DELETE-ROUTE: ')
        const result = await this.hikerRepo.delete({id: id})
        return result
    }
    
}
