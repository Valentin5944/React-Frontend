export interface PostAuthor {
  id: number;
  email: string;
}

export interface PostCategory {
  id: number;
  name: string;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  authorId: number;
  categoryId: number;
  author: PostAuthor;
  category: PostCategory;
}