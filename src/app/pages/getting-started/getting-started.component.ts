import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SiteService } from '../../services/site.service';
import { CodeExample } from '../../models/site.model';
import { CodeBlockComponent } from '../../components/code-block/code-block.component';

@Component({
  selector: 'app-getting-started',
  standalone: true,
  imports: [CommonModule, RouterLink, CodeBlockComponent],
  templateUrl: './getting-started.component.html',
  styleUrl: './getting-started.component.css'
})
export class GettingStartedComponent implements OnInit {
  codeExamples: CodeExample[] = [];

  constructor(private siteService: SiteService) {}

  ngOnInit(): void {
    this.codeExamples = this.siteService.getCodeExamples();
  }
}
