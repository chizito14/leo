import { Entity, PrimaryGeneratedColumn, Column, PrimaryColumn } from "typeorm";

@Entity()
export class Panic {

  @PrimaryColumn()
  id: string;

  @Column()
  status: string;

  @Column()
  date: Date

  @Column()
  balizaId: string

  @Column()
  hikerId: string

}