import { BadRequestException, Body, Controller, Delete, Get, Logger, Param, ParseIntPipe, Post, Query, UseGuards } from "@nestjs/common";
import { Baliza } from "../entity/baliza.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { AddStatusBaliza } from "../dto/add-status-baliza";
import { Status } from "../entity/status.entity";
import { JwtAuthGuard } from "src/admin/auth/jwt-auth";
import { v4 } from "uuid";

@Controller('status')
export class StatusController {

    private logger = new Logger('STATUS-CONTROLLER')    

    constructor(
        @InjectRepository(Baliza)
        private balizaRepo: Repository<Baliza>,
        @InjectRepository(Status)
        private statusRepo: Repository<Status>,
    ) {}

    @Post('add-status')
    async addStatus(@Body() entry: AddStatusBaliza) {
        this.logger.log('ADD-STATUS-ROUTE: ', entry.idBaliza)
        const result = await this.balizaRepo.findOneBy({id: entry.idBaliza})
        if (!result) return new BadRequestException('Baliza no registrada')
        const id = v4()
        await this.statusRepo.save({
                id: id,
                ...entry
        })
    }

    @Get('find-many')
    @UseGuards(JwtAuthGuard)
    async findManyStatus(@Query() entry: { page?: string, perPage?: string } ) {
        this.logger.log('FINDMANY-STATUS-ROUTE')
        let page = 1
        let perPage = 10

        if (entry.page) page = parseInt(entry.page);
        if (entry.perPage) perPage = parseInt(entry.perPage);
        
        const result = await this.statusRepo.find({ skip: page, take: perPage })
        return result
    }

    @Get('find-id')
    @UseGuards(JwtAuthGuard)
    async findManyStatusById(@Query() entry: { idBaliza: string, page?: string, perPage?: string } ) {
        this.logger.log('FINDMANY-STATUS-ROUTE')
        let page = 1
        let perPage = 10

        if (entry.page) page = parseInt(entry.page);
        if (entry.perPage) perPage = parseInt(entry.perPage);
        
        const result = await this.statusRepo.findAndCount({ 
            where: {
                idBaliza: entry.idBaliza
            },
            skip: page, 
            take: perPage,
        })
        return result[0]
    }

    
    @Post('conexion')
    async healthCheck( @Body() entry: { 
        baliza: string,
        evento: string,
        clima: {
            "temp": number,
            "hum": number,
            "pres": number,
        },
        hora: string
    } ) {
        this.logger.log('HEALTH-ROUTE: ', entry.baliza)
        return { text: 'Hola' }
        
    }

}