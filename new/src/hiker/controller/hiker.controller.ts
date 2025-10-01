import { BadRequestException, Body, Controller, Delete, Get, Logger, Param, ParseIntPipe, Patch, Post, Query, UseGuards } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CreateHikerEntry } from "../dto/create-hiker";
import { Hiker } from "../entity/hiker.entity";
import { JwtAuthGuard } from "src/admin/auth/jwt-auth";
import { v4 } from "uuid";
import { LoginHikerEntry } from "../dto/login-hiker";

@Controller('hiker')
export class HikerController {

    constructor(
        @InjectRepository(Hiker)
        private hikerRepo: Repository<Hiker>,
    ) {}

    private logger = new Logger('HIKER-CONTROLLER')
    
    @Post('login')
    async loginHiker( @Body() entry: LoginHikerEntry ) {
        this.logger.log('LOGIN-ROUTE: ', entry.email)
        const result = await this.hikerRepo.findOneBy({email: entry.email})
        if (!result) throw new BadRequestException('Email no registrado')
        if (result?.password != entry.password) throw new BadRequestException('Contraseña incorrecta')
        return {
            id: result.id
        }
    }
    
    @Post('create')
    async createHiker( @Body() entry: CreateHikerEntry ) {
        this.logger.log('CREATE-ROUTE: ', entry.email)
        const id = v4()
        await this.hikerRepo.save({
            id: id,
            ...entry
        })
    }
    
    @Get('find/:id')
    async getHikerById( @Param('id') id: string ) {
        this.logger.log('FINDBYID-ROUTE: ', id)
        const result = await this.hikerRepo.findOneBy({id: id})
        return result
    }

    @Get('find-many')
    @UseGuards(JwtAuthGuard)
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
    async deleteHiker( @Param('id') id: string ) {
        this.logger.log('DELETE-ROUTE: ')
        await this.hikerRepo.delete({id: id})
    }
    
}
