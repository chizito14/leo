import { Entity, Column, PrimaryGeneratedColumn, PrimaryColumn } from 'typeorm'; 

// TABLA DE BASE DE DATOS QUE DEBE CREAR TYPEORM
@Entity()
export class Admin {

  @PrimaryColumn()
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: string;

  @Column()
  password: string;

}
