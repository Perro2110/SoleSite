import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PostsService } from '../../services/posts.service';
import { MiniPost, ListPost } from '../../models/post.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  miniPosts: MiniPost[];
  listPosts: ListPost[];

  constructor(private postsService: PostsService) {
    this.miniPosts = this.postsService.getMiniPosts();
    this.listPosts = this.postsService.getListPosts();
  }
}
