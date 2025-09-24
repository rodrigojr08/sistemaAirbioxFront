import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { SHARED_IMPORTS } from './../../shared/shared-imports';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from './../../services/auth.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationService } from 'src/app/services/navigation.service';

@Component({
  selector: "main",
  standalone: true,
  imports: [SHARED_IMPORTS],
  templateUrl: "./main.page.html",
  styleUrls: ["./main.page.scss"],
})
export class MainPage implements OnInit {
  isDashboard = false;
  private router = inject(Router);
  private auth = inject(AuthService);
  private destroyRef = inject(DestroyRef);

  constructor(
    private navService: NavigationService
  ) {}

  ngOnInit() {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((e) => {
        this.isDashboard = e.urlAfterRedirects === '/dashboard';
      });
  }

  voltar() {
    this.navService.back();
  }

  isActive(route: string): boolean {
    return this.router.url === route;
  }

  logout() {
    this.auth.logout();
  }
}
