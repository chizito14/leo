import { Body, Controller, Get, Logger, Param, ParseIntPipe, Post } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Admin } from "../entity/admin.entity";
import { CreateAdminEntry } from "../dto/create-admin";

@Controller('admin')
export class AdminController {

    // EN EL CONSTURCTOR DE LA CLASE
    // ESTAMOS AÑADIENDO LA VARIABLE PARA MANEJAR   
    // EL REPOSITORY DE LA TABLA Admin DE BASE DE DATOS
    constructor(
        @InjectRepository(Admin)
        private adminRepo: Repository<Admin>,
    ) {}

    private logger = new Logger('ADMIN-CONTROLLER')

    @Post('create')
    async createAdmin( @Body() entry: CreateAdminEntry ) {
        this.logger.log('CREATE-ROUTE: ', entry.email)
        const result = await this.adminRepo.save(entry)
        return result.id
    }

    @Get('find/:id')
    async getAdminById( @Param('id', ParseIntPipe) id: number ) {
        this.logger.log('FINDBYID-ROUTE: ', id)
        const result = await this.adminRepo.findOneBy({id: id})
        return result
    }

}



