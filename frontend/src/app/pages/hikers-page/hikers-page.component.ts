import { Component } from '@angular/core';
import { HikersData } from '../../constants/hikers';

@Component({
  selector: 'app-hikers-page',
  standalone: true,
  imports: [],
  templateUrl: './hikers-page.component.html',
  styleUrl: './hikers-page.component.scss'
})
export class HikersPageComponent {
  hikers: IHiker[] = HikersData

}


export interface IHiker {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  weight: number;
  height: number;
  nameEmergencyA: string;
  numberEmergencyA: string;
  nameEmergencyB: string;
  numberEmergencyB: string;
  condiciones: string;
  alergias: string;
  medicamentos: string;
  tipoSangre: string;   
}