import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Baliza {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  latitude: number;
    
  @Column()
  longitude: number;
}