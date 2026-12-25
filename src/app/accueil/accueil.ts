import { CUSTOM_ELEMENTS_SCHEMA, Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [RouterLink],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css'
})
export class Accueil {
  
  counter1 = 0;
  counter2 = 0;
  counter3 = 0;

  constructor(private router: Router) {}

  ngOnInit() {
    this.animateCounter('counter1', 500, 2000);
    this.animateCounter('counter2', 20, 2000);
    this.animateCounter('counter3', 98, 2000);
  }

  animateCounter(field: string, target: number, duration: number) {
    const step = target / (duration / 20);
    const interval = setInterval(() => {
      (this as any)[field] += Math.ceil(step);
      if ((this as any)[field] >= target) {
        (this as any)[field] = target;
        clearInterval(interval);
      }
    }, 20);
  }

  goToContact() {
    this.router.navigate(['/contact']);
  }
}