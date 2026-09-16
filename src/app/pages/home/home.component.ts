import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SiteService } from '../../services/site.service';
import { EcosystemPackage } from '../../models/site.model';
import { PipelineComponent } from '../../components/pipeline/pipeline.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, PipelineComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  missionStatement: string = '';
  corePackages: EcosystemPackage[] = [];
  extensionPackages: EcosystemPackage[] = [];

  constructor(private siteService: SiteService) {}

  ngOnInit(): void {
    this.missionStatement = this.siteService.getMissionStatement();
    const allPkgs = this.siteService.getEcosystemPackages();
    this.corePackages = allPkgs.filter(p => p.isCore);
    this.extensionPackages = allPkgs.filter(p => !p.isCore);
  }
}
