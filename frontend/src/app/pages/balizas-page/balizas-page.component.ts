import { Component } from '@angular/core';
import { BalizasData } from '../../constants/balizas';

@Component({
  selector: 'app-balizas-page',
  standalone: true,
  imports: [],
  templateUrl: './balizas-page.component.html',
  styleUrl: './balizas-page.component.scss'
})
export class BalizasPageComponent {
  balizas: IBaliza[] = BalizasData

}

export interface IBaliza {
  id: number;
  latitude: number;
  longitude: number;
}