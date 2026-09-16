import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SiteService } from '../../services/site.service';
import { Lesson } from '../../models/site.model';
import { CodeBlockComponent } from '../../components/code-block/code-block.component';

@Component({
  selector: 'app-lesson-solelogics',
  standalone: true,
  imports: [CommonModule, RouterLink, CodeBlockComponent],
  templateUrl: './lesson-solelogics.component.html',
  styleUrl: './lesson-solelogics.component.css'
})
export class LessonSolelogicsComponent implements OnInit {
  lesson!: Lesson;

  constructor(private siteService: SiteService) {}

  ngOnInit(): void {
    this.lesson = this.siteService.getSoleLogicsLesson();
  }
}
