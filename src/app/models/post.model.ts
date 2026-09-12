export interface Post {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  dateIso: string;
  author: string;
  image: string;
  media3d?: boolean;
  body: string[];
  likes: number;
  comments: number;
  category: string;
}

export interface MiniPost {
  id: string;
  title: string;
  date: string;
  dateIso: string;
  image: string;
}

export interface ListPost {
  id: string;
  title: string;
  date: string;
  dateIso: string;
  image: string;
}
