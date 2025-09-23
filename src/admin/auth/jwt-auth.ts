import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Admin } from "../entity/admin.entity";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class JwtAuthGuard implements CanActivate {

    constructor(
        private jwtService: JwtService,
        @InjectRepository(Admin)
        private adminRepo: Repository<Admin>,
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest()       
        if ( !request.headers['authorization'] ) throw new UnauthorizedException() 
        const [type, token] = request.headers['authorization'].split(' ') ?? []
        if ( type != 'Bearer' || !token ) throw new UnauthorizedException()                       
        try {
            const payload = await this.jwtService.verifyAsync( token )
            const userData = await this.validate( payload.id )
            request['user'] = userData
        } catch { 
            throw new UnauthorizedException() 
        }
        return true
    }
    
    private async validate(id: string) {
        const user = await this.adminRepo.findOneBy( { id: id } )
        if ( !user ) throw new Error('Admin no registrado')
        return user
    }

}