import { create } from "zustand";

interface Post {
  id: string;
  author: string;
  content: string;
  createdAt: string;
}

interface PostState {
  posts: Post[];
  loadPosts: (username: string) => void;
  addPost: (username: string, content: string) => void;
  editPost: (id: string, content: string, username: string) => void;
  deletePost: (id: string, username: string) => void;
}

export const usePostStore = create<PostState>((set) => ({
  posts: [],

  loadPosts: (username) => {
    const userPosts = JSON.parse(localStorage.getItem(`posts_${username}`) || "[]");
    set({ posts: userPosts });
  },

  addPost: (username, content) => {
    const newPost: Post = {
      id: Date.now().toString(),
      author: username,
      content,
      createdAt: new Date().toISOString(),
    };

    const userPosts = JSON.parse(localStorage.getItem(`posts_${username}`) || "[]");
    const updated = [newPost, ...userPosts];
    localStorage.setItem(`posts_${username}`, JSON.stringify(updated));
    set({ posts: updated });
  },

  editPost: (id, content, username) => {
    const userPosts = JSON.parse(localStorage.getItem(`posts_${username}`) || "[]");
    const updated = userPosts.map((post: Post) =>
      post.id === id ? { ...post, content } : post
    );
    localStorage.setItem(`posts_${username}`, JSON.stringify(updated));
    set({ posts: updated });
  },

  deletePost: (id, username) => {
    const userPosts = JSON.parse(localStorage.getItem(`posts_${username}`) || "[]");
    const updated = userPosts.filter((post: Post) => post.id !== id);
    localStorage.setItem(`posts_${username}`, JSON.stringify(updated));
    set({ posts: updated });
  },
}));
