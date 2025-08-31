import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Panic {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  status: string;

  @Column()
  date: Date

  @Column()
  balizaId: string

  @Column()
  hikerId: string

}