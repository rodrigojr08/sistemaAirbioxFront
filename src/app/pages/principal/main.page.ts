import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from './../../shared/shared-imports';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map, mergeMap } from 'rxjs/operators';
import { AuthService } from './../../services/auth.service';



@Component({
  selector: 'main',
  standalone: true,
  imports: [SHARED_IMPORTS],
  templateUrl: './main.page.html',
  styleUrls: ['./main.page.scss'],
})
export class MainPage implements OnInit {
  pageTitle = 'Página Principal';
  isDashboard = false;

  constructor(private router: Router, private route: ActivatedRoute, private auth: AuthService) { }

  ngOnInit() {
      this.router.events
      .pipe(
        filter(e => e instanceof NavigationEnd),
        map(() => {
          let r = this.route.root;
          while (r.firstChild) {
            r = r.firstChild;
          }
          return { data: r.snapshot.data, url: this.router.url };
        })
      )
      .subscribe(({ data, url }) => {
        this.pageTitle = data['title'] ?? 'App';
        this.isDashboard = url === '/dashboard';
      });
  }

    isActive(route: string): boolean {
    return this.router.url === route;
  }

    logout() {
    this.auth.logout();
  }

}
