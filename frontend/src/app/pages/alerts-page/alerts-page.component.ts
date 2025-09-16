import { Component } from '@angular/core';
import { AlertsData } from '../../constants/alerts';

@Component({
  selector: 'app-alerts-page',
  standalone: true,
  imports: [],
  templateUrl: './alerts-page.component.html',
  styleUrl: './alerts-page.component.scss'
})
export class AlertsPageComponent {
  alerts: IAlerts[] = AlertsData

}

export interface IAlerts {
  id: number;
  status: string;
  date: Date
  balizaId: string
  hikerId: string
}