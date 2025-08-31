import { Body, Controller, Get, Logger, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common";
import { Panic } from "../entity/panic.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Baliza } from "src/baliza/entity/baliza.entity";
import { Repository } from "typeorm";
import { CreateAlertEntry } from "../dto/create-alert";
import { UpdateAlertEntry } from "../dto/updatealert";

@Controller('panic')
export class PanicController {

    constructor(
        @InjectRepository(Panic)
        private panicRepo: Repository<Panic>,
        ) {}

    private logger = new Logger('PANIC-CONTROLLER') 

    @Post('create')
    async createAlert( @Body() entry: CreateAlertEntry ) {
        this.logger.log('CREATE-ROUTE: ')  
        const result = await this.panicRepo.save(entry)
        return result.id     
    }

    @Get('findmany')
    async getManyPanico (@Query() entry: { page?: string, perPage?: string } ) {
        this.logger.log('FINDMANY-ROUTE: ')
        let page = 1
        let perPage = 10

        if (entry.page) page = parseInt(entry.page);
        if (entry.perPage) perPage = parseInt(entry.perPage);
        
        const result = await this.panicRepo.find({ skip: page, take: perPage })
        return result
    }

    @Get('findone/:id')
    async getOnePanico ( @Param('id', ParseIntPipe) id: number ) {
        this.logger.log('FINDONE-ROUTE: ')
        const result = await this.panicRepo.findOneBy({id: id})
        return result
    }

    @Patch('update')
    async updatePanico( @Body() entry: UpdateAlertEntry){
        this.logger.log('UPDATE-ROUTE')
        await this.panicRepo.update({ id: parseInt(entry.id), }, {
            status: entry.status
        })
    }

}