import { Component } from '@angular/core';
import { ActivityCard } from '../activity-card/activity-card';
import { ACTIVIDADES } from '../../data'; // <-- IMPORTAMOS LOS DATOS

@Component({
  selector: 'app-activities',
  standalone: true,
  imports: [ActivityCard],
  templateUrl: './activities.html',
})
export class Activities {
  // Asignamos el array importado a una variable del componente
  actividades = ACTIVIDADES;
}
