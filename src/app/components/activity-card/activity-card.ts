import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para los pipes (uppercase, currency)

@Component({
  selector: 'app-activity-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activity-card.html', // Asegúrate de que este sea el nombre de tu HTML
})
export class ActivityCard {
  @Input() nombre: string = '';
  @Input() descripcion: string = '';
  @Input() imagen: string = '';
  @Input() precio: number = 0;
}
