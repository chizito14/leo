import { Column, Entity, PrimaryColumn} from "typeorm"

@Entity()
export class Hiker {

  @PrimaryColumn()
  id: string
  @Column()
  firstName: string
  @Column()
  lastName: string
  @Column()
  email: string
  @Column()
  password: string
  @Column()
  age: number
  @Column()
  weight: number
  @Column()
  height: number
  @Column()
  nameEmergencyA: string
  @Column()
  numberEmergencyA: string
  @Column()
  nameEmergencyB: string
  @Column()
  numberEmergencyB: string
  @Column()
  condiciones: string
  @Column()
  alergias: string
  @Column()
  medicamentos: string
  @Column()
  tipoSangre: string;
    
}