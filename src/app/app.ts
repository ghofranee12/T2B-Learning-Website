import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 't2b-learning';
  isAdmin = false;

  constructor(private router: Router) {
    this.router.events.pipe(
      filter((event: any) => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.isAdmin = event.url.includes('/admin');
    });
  }

  isAdminRoute(): boolean {
    return this.isAdmin;
  }
  scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
}