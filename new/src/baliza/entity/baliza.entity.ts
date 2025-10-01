import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Baliza {

  @PrimaryColumn()
  id: string;

  @Column()
  latitude: number;
    
  @Column()
  longitude: number;
}