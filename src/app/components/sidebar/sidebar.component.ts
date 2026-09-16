import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { SiteService } from '../../services/site.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit, OnDestroy {
  missionStatement: string = '';
  currentRoute: string = '';
  private routerSub!: Subscription;

  constructor(private siteService: SiteService, private router: Router) {}

  ngOnInit(): void {
    this.missionStatement = this.siteService.getMissionStatement();
    this.currentRoute = this.router.url;

    this.routerSub = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentRoute = event.urlAfterRedirects;
    });
  }

  ngOnDestroy(): void {
    if (this.routerSub) {
      this.routerSub.unsubscribe();
    }
  }

  isSoleLogicsRoute(): boolean {
    return this.currentRoute.includes('lesson-solelogics');
  }
}
