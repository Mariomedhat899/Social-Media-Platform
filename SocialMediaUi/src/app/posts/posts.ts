import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { PostService } from '../services/post.service';
import { AuthService } from '../services/auth.service';
import { Post } from '../models/post.model';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [RouterLink, DatePipe, FormsModule],
  templateUrl: './posts.html',
  styleUrls: ['./posts.css']
})
export class PostsComponent implements OnInit, OnDestroy {
  posts: Post[] = [];
  loading: boolean = false;
  error: string = '';
  userId: string = '';
  newPostContent: string = '';
  newPostImageUrl: string = '';
  creating: boolean = false;
  private userSub: any;

  constructor(
    private postService: PostService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = this.authService.getUser();
    if (user) {
      this.userId = user._id || '';
    }
    this.loadPosts();

    this.userSub = this.authService.currentUser$.subscribe(user => {
      this.userId = user ? (user._id || '') : '';
      this.loadPosts();
    });
  }

  ngOnDestroy(): void {
    if (this.userSub) {
      this.userSub.unsubscribe();
    }
  }

  loadPosts(): void {
    this.loading = true;
    this.postService.getAllPosts().subscribe({
      next: (posts) => {
        this.posts = posts;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load posts';
        this.loading = false;
        console.error(err);
      }
    });
  }

  viewPost(id: string | undefined): void {
    if (id) this.router.navigate(['/posts', id]);
  }

  createPost(): void {
    if (!this.newPostContent.trim()) return;

    this.creating = true;
    const postData = {
      userId: this.userId,
      content: this.newPostContent.trim(),
      imageUrl: this.newPostImageUrl.trim(),
    };

    this.postService.createPost(postData).subscribe({
      next: (res) => {
        alert('Post created!');
        this.newPostContent = '';
        this.newPostImageUrl = '';
        this.creating = false;
        this.loadPosts();
      },
      error: (err) => {
        console.error('Create error:', err);
        this.error = 'Failed to create post';
        this.creating = false;
      }
    });
  }

  deletePost(id: string): void {
    this.postService.deletePost(id).subscribe({
      next: () => {
        alert('Post deleted');
        this.loadPosts();
      },
      error: (err) => {
        alert('Failed to delete post');
        console.error(err);
      }
    });
  }
}
