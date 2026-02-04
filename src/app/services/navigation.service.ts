import { Injectable } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private history: string[] = [];

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.history.push(event.urlAfterRedirects);
      });
  }

  back(): void {
    this.history.pop(); // remove rota atual
    const previous = this.history.pop(); // pega a anterior

    if (previous) {
      this.router.navigateByUrl(previous);
    } else {
      // fallback caso não tenha histórico
      this.router.navigateByUrl('/dashboard');
    }
  }

  clearHistory(): void {
    this.history = [];
  }
}