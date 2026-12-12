import { Component } from '@angular/core';
import { HORARIOS } from '../../data';

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [],
  templateUrl: './schedule.html',
})
export class Schedule {
  horarios = HORARIOS;
}
