import { Component } from '@angular/core';
// Fíjate que ahora quitamos la palabra "Component" en los nombres
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Activities } from './components/activities/activities';
import { Schedule } from './components/schedule/schedule';
import { Team } from './components/team/team';
import { Faq } from './components/faq/faq';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Navbar, Hero, Activities, Schedule, Team, Faq, Footer],
  templateUrl: './app.html', // Asegúrate de que se llame app.html y no app.component.html
  styleUrl: './app.css',
})
export class App {
  title = 'bs-a1-SanzNadal';
}
