import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm'; 

// TABLA DE BASE DE DATOS QUE DEBE CREAR TYPEORM
@Entity()
export class Admin {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: string;

  @Column()
  password: string;

}
