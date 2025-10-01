import { BadRequestException, Body, Controller, Get, Logger, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { Panic } from "../entity/panic.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateAlertEntry } from "../dto/create-alert";
import { UpdateAlertEntry } from "../dto/update-alert";
import { JwtAuthGuard } from "src/admin/auth/jwt-auth";
import { v4 } from "uuid";
import { WsGateway } from "src/websockets/ws.gateway";
import { Hiker } from "src/hiker/entity/hiker.entity";

@Controller('panic')
export class PanicController {

    constructor(
        private readonly gateway: WsGateway,
        @InjectRepository(Panic)
        private panicRepo: Repository<Panic>,
        @InjectRepository(Hiker)
        private hikerRepo: Repository<Hiker>,
    ) {}

    private logger = new Logger('PANIC-CONTROLLER') 

    @Post('create')
    async createAlert( @Body() entry: CreateAlertEntry ) {
        this.logger.log('CREATE-ROUTE: Hiker:', entry.hikerId ?? 'not-registered' )  
        const id = v4()
        await this.panicRepo.save({
            id: id,
            status: 'Sin Atender', // SIN ATENDER
            date: entry.date,
            balizaId: entry.balizaId,
            hikerId: entry.hikerId ?? 'not-registered'
        })
        if (!entry.hikerId)
            await this.gateway.sendSimplePanic( entry.balizaId, id, 'not-registered' )
        const hiker = await this.hikerRepo.findOneBy({id: entry.hikerId})
        if (!hiker) throw new BadRequestException('Excursionista no existe')
        await this.gateway.sendPanic( entry.balizaId, id, hiker )
    }

    @Get('find-many')
    @UseGuards(JwtAuthGuard)
    async getManyPanico (@Query() entry: { page?: string, perPage?: string } ) {
        this.logger.log('FINDMANY-ROUTE: ')
        let page = 1
        let perPage = 10

        if (entry.page) page = parseInt(entry.page);
        if (entry.perPage) perPage = parseInt(entry.perPage);
        
        const result = await this.panicRepo.find({ skip: page, take: perPage })
        return result
    }

    @Patch('update')
    @UseGuards(JwtAuthGuard)
    async updatePanico( @Body() entry: UpdateAlertEntry ){
        this.logger.log('UPDATE-ROUTE')
        const panic = await this.panicRepo.findOneBy({id: entry.id})
        if (!panic) return new BadRequestException('Alerta no registrada') 
        panic.status = entry.status
        await this.panicRepo.save(panic)
    }

}