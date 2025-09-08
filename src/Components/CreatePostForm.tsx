// src/components/CreatePostForm.tsx
import { useState } from "react";

interface Props {
  onAddPost: (title: string, body: string, image?: string) => void;
}

export default function CreatePostForm({ onAddPost }: Props) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onAddPost(title, body, image.trim() ? image : undefined);
    setTitle("");
    setBody("");
    setImage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 border rounded mb-6 bg-white shadow"
    >
      <h2 className="font-bold text-lg mb-2">Create a new post</h2>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 rounded w-full mb-2"
        required
      />

      <textarea
        placeholder="Write something..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
        className="border p-2 rounded w-full mb-2"
        rows={4}
        required
      />

      <input
        type="text"
        placeholder="Image URL (optional)"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />

      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
      >
        Post
      </button>
    </form>
  );
}
