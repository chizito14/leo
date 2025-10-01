import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Status {

  @PrimaryColumn()
  id: string;

  @Column()
  idBaliza: string;
    
  @Column()
  humedad: number;
  
  @Column()
  presion_atmosferica: number;
  
  @Column()
  temperatura: number;

  @Column()
  hora: string
}