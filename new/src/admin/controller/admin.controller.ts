import { BadRequestException, Body, Controller, Get, Logger, Post, UseGuards } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Admin } from "../entity/admin.entity";
import { CreateAdminEntry } from "../dto/create-admin";
import { JwtAuthGuard } from "../auth/jwt-auth";
import { LoginAdminEntry } from "../dto/login-admin";
import { JwtService } from "@nestjs/jwt";
import { v4 } from "uuid";

@Controller('admin')
export class AdminController {

    // EN EL CONSTURCTOR DE LA CLASE
    // ESTAMOS AÑADIENDO LA VARIABLE PARA MANEJAR   
    // EL REPOSITORY DE LA TABLA Admin DE BASE DE DATOS
    constructor(
        @InjectRepository(Admin)
        private adminRepo: Repository<Admin>,
        private readonly jwt: JwtService
    ) {}

    private logger = new Logger('ADMIN-CONTROLLER')

    @Post('register')
    async registerAdmin( @Body() entry: CreateAdminEntry ) {
        this.logger.log('REGISTER-ROUTE: ', entry.email)
        const id = v4()
        const result = await this.adminRepo.findOneBy({ email: entry.email })
        if ( result ) return new BadRequestException(' Email registrado ')    
        await this.adminRepo.save({
            id: id,
            firstName: entry.firstName,
            lastName: entry.lastName,
            email: entry.email,
            password: entry.password    
        })
    }

    @Post('login')
    async loginAdmin( @Body() entry: LoginAdminEntry ) {
        this.logger.log('LOGIN-ROUTE: ', entry.email)
        const result = await this.adminRepo.findOneBy({ email: entry.email })
        if ( !result ) return new BadRequestException(' Email no registrado ')    
        if ( result.password != entry.password ) throw new BadRequestException('Contraseña incorrecta')
        const token = await this.jwt.signAsync( { id: result.id } )
        return { token: token, id: result.id }
        
    }

    @Get('token')
    @UseGuards(JwtAuthGuard)
    async verifyToken() {}

}



