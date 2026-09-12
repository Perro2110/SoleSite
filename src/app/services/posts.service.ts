import { Injectable } from '@angular/core';
import { Post, MiniPost, ListPost } from '../models/post.model';

const LOREM_SHORT =
  'Mauris neque quam, fermentum ut nisl vitae, convallis maximus nisl. Sed mattis nunc id lorem euismod placerat. Vivamus porttitor magna enim, ac accumsan tortor cursus at. Phasellus sed ultricies mi non congue ullam corper.';

const LOREM_LONG =
  'Mauris neque quam, fermentum ut nisl vitae, convallis maximus nisl. Sed mattis nunc id lorem euismod placerat. Vivamus porttitor magna enim, ac accumsan tortor cursus at. Phasellus sed ultricies mi non congue ullam corper. Praesent tincidunt sed tellus ut rutrum. Sed vitae justo condimentum, porta lectus vitae, ultricies congue gravida diam non fringilla.';

const LOREM_EXTRA =
  'Nunc quis dui scelerisque, scelerisque urna ut, dapibus orci. Sed vitae condimentum lectus, ut imperdiet quam. Maecenas in justo ut nulla aliquam sodales vel at ligula. Sed blandit diam odio, sed fringilla lectus molestie sit amet. Praesent eu tortor viverra lorem mattis pulvinar feugiat in turpis.';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  private posts: Post[] = [
    {
      id: 'sole-jl-apprendimento-simbolico',
      title: 'SOLE.jl: apprendimento simbolico ed explainable AI in Julia',
      excerpt: 'Lorem ipsum dolor amet nullam consequat etiam feugiat',
      date: '1 Novembre 2025',
      dateIso: '2025-11-01',
      author: 'Jane Doe',
      image: 'images/pic01.jpg',
      media3d: true,
      body: [LOREM_LONG, LOREM_EXTRA],
      likes: 28,
      comments: 128,
      category: 'General'
    },
    {
      id: 'alberi-decisione-modali-serie-temporali',
      title: 'Alberi di decisione modali per serie temporali multivariate',
      excerpt: 'Lorem ipsum dolor amet nullam consequat etiam feugiat',
      date: '25 Ottobre 2025',
      dateIso: '2025-10-25',
      author: 'Jane Doe',
      image: 'images/pic02.jpg',
      body: [LOREM_SHORT],
      likes: 28,
      comments: 128,
      category: 'General'
    },
    {
      id: 'dalle-regole-ai-modelli',
      title: 'Dalle regole ai modelli: interpretabilità in SOLE.jl',
      excerpt: 'Lorem ipsum dolor amet nullam consequat etiam feugiat',
      date: '22 Ottobre 2025',
      dateIso: '2025-10-22',
      author: 'Jane Doe',
      image: 'images/pic03.jpg',
      body: [LOREM_LONG + ' Cras vehicula tellus eu ligula viverra, ac fringilla turpis suscipit. Quisque vestibulum rhoncus ligula.'],
      likes: 28,
      comments: 128,
      category: 'General'
    }
  ];

  private miniPosts: MiniPost[] = [
    { id: 'nuova-release-v04', title: 'Nuova release v0.4', date: '20 Ottobre 2025', dateIso: '2025-10-20', image: 'images/pic04.jpg' },
    { id: 'benchmark-dataset-eeg', title: 'Benchmark su dataset EEG', date: '19 Ottobre 2025', dateIso: '2025-10-19', image: 'images/pic05.jpg' },
    { id: 'guida-introduttiva-regole', title: 'Guida introduttiva alle regole', date: '18 Ottobre 2025', dateIso: '2025-10-18', image: 'images/pic06.jpg' },
    { id: 'sole-jl-juliacon-2026', title: 'SOLE.jl al JuliaCon 2026', date: '17 Ottobre 2025', dateIso: '2025-10-17', image: 'images/pic07.jpg' }
  ];

  private listPosts: ListPost[] = [
    { id: 'installare-sole-jl', title: 'Come installare SOLE.jl in 5 minuti', date: '20 Ottobre 2025', dateIso: '2025-10-20', image: 'images/pic08.jpg' },
    { id: 'estrarre-regole-random-forest', title: 'Estrarre regole da un Random Forest', date: '15 Ottobre 2025', dateIso: '2025-10-15', image: 'images/pic09.jpg' },
    { id: 'logica-temporale-modale', title: 'Logica temporale e modale per serie storiche', date: '10 Ottobre 2025', dateIso: '2025-10-10', image: 'images/pic10.jpg' },
    { id: 'confronto-framework-xai', title: 'Confronto tra SOLE.jl e altri framework XAI', date: '8 Ottobre 2025', dateIso: '2025-10-08', image: 'images/pic11.jpg' },
    { id: 'diagnosi-medica-interpretabile', title: "Casi d'uso: diagnosi medica interpretabile", date: '7 Ottobre 2025', dateIso: '2025-10-06', image: 'images/pic12.jpg' }
  ];

  getPosts(): Post[] {
    return this.posts;
  }

  getPostById(id: string): Post | undefined {
    return this.posts.find(p => p.id === id);
  }

  getMiniPosts(): MiniPost[] {
    return this.miniPosts;
  }

  getListPosts(): ListPost[] {
    return this.listPosts;
  }
}
