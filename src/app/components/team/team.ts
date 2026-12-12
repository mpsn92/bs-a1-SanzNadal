import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MONITORES } from '../../data';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team.html',
})
export class Team {
  monitores = MONITORES;
}
