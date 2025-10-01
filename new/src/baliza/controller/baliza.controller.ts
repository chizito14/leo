import { Body, Controller, Delete, Get, Logger, Param, ParseIntPipe, Post, Query, UseGuards } from "@nestjs/common";
import { Baliza } from "../entity/baliza.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateBaliza } from "../dto/create-baliza.entry";
import { JwtAuthGuard } from "src/admin/auth/jwt-auth";
import { v4 } from "uuid";

@Controller('baliza')
export class BalizaController {

    private logger = new Logger('BALIZA-CONTROLLER')    
    
    constructor(
        @InjectRepository(Baliza)
        private balizaRepo: Repository<Baliza>,
    ) {}

    @Post('create')
    @UseGuards(JwtAuthGuard)
    async createBaliza(@Body() entry: CreateBaliza ) {
        this.logger.log('CREATE-BALIZA-ROUTE: ')
        await this.balizaRepo.save({
            id: v4(),
            ...entry
        })
    }

    @Get('find-many')
    //@UseGuards(JwtAuthGuard)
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
    @UseGuards(JwtAuthGuard)
    async findOne( @Param('id') id: string  ) {
        this.logger.log('FINDONE-BALIZA-ROUTE: ')
        const result = await this.balizaRepo.findOneBy({id: id})
        return result
    }

    @Delete('delete/:id')
    @UseGuards(JwtAuthGuard)
    async deleteBaliza( @Param('id') id: string ) {
        this.logger.log('DELETE-ROUTE: ')
        await this.balizaRepo.delete({id: id})
    }
}