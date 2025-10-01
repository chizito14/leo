import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HikerController } from './hiker/controller/hiker.controller';
import { Hiker } from './hiker/entity/hiker.entity';
import { PanicController } from './panic/controller/panic.controller';
import { BalizaController } from './baliza/controller/baliza.controller';
import { Panic } from './panic/entity/panic.entity';
import { Baliza } from './baliza/entity/baliza.entity';
import { AdminController } from './admin/controller/admin.controller';
import { Admin } from './admin/entity/admin.entity';
import { JwtModule } from '@nestjs/jwt';
import { Status } from './baliza/entity/status.entity';
import { StatusController } from './baliza/controller/status.controller';
import { WsGateway } from './websockets/ws.gateway';
import { ConnectionManager } from './websockets/service/connection-manager';

@Module({
  imports: [

    // CONFIGURACIONES PARA INICIAR Y CONECTARSE A LA DB
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'admin',
      password: '12345678',
      database: 'db_leandro',
      entities: [Admin, Hiker, Panic, Baliza, Status],
      synchronize: true,
      autoLoadEntities: true,
    }),

    // ESTA LINEA ES PARA CONSTRUIR LAS TABLAS
    TypeOrmModule.forFeature([
      Admin,
      Hiker,
      Panic,
      Baliza,
      Status
    ]),

    JwtModule.register({
      secret: 'secret-token',
      signOptions: { expiresIn: '24h' },
    }),
  ],
  controllers: [
    // ARRANCAR CONTROLLERS
    AdminController,
    HikerController,
    PanicController,
    BalizaController,
    StatusController
  ],
  providers: [
    WsGateway, 
    ConnectionManager,
  ],
})
export class AppModule {}

// npm i uuid @nestjs/typeorm typeorm pg

/* 
  LISTA DE LIBRERIAS INSTALADAS 

  UUID ES PARA GENERAR IDS LARGOS PERO TODAVIA NO LA ESTAMOS USANDO
  NESTJS/TYPEORM Y TYPEORM SON MANEJADORES DE DB DE LA DOCUMENTACION DE NEST
  PG ES PARA MANEJAR LA BASE DE DATOS POSTGRES, LA NECESITA TYPEORM

*/