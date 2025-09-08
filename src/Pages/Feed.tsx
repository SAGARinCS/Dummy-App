// src/Pages/Feed.tsx
import { fetchPosts } from "../api/posts";
import PostCard from "../Components/PostCard";
import CreatePostForm from "../Components/CreatePostForm";
import { useAuthStore } from "../Store/auth";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

export default function Feed() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const {
    data: apiPosts,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const [localPosts, setLocalPosts] = useState<any[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);

  // Load user local posts & profile photo
  useEffect(() => {
    if (!user) navigate("/login");
    const stored = JSON.parse(
      localStorage.getItem(`localPosts_${user}`) || "[]"
    );
    setLocalPosts(stored);

    const storedPhoto = localStorage.getItem(`profilePhoto_${user}`);
    if (storedPhoto) setProfilePhoto(storedPhoto);
  }, [user, navigate]);

  // Persist dark mode
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  const saveLocalPosts = (updatedPosts: any[]) => {
    if (!user) return;
    localStorage.setItem(`localPosts_${user}`, JSON.stringify(updatedPosts));
    setLocalPosts(updatedPosts);
  };

  const handleAddPost = (title: string, body: string, image?: string) => {
    if (!user) return;
    const newPost = { id: Date.now(), title, body, image, userId: user };
    saveLocalPosts([newPost, ...localPosts]);
    setShowCreateForm(false);
  };

  const handleDelete = (id: number) => {
    const updated = localPosts.filter((p) => p.id !== id);
    saveLocalPosts(updated);
  };

  const handleEdit = (
    id: number,
    title: string,
    body: string,
    image?: string
  ) => {
    const updated = localPosts.map((p) =>
      p.id === id ? { ...p, title, body, image } : p
    );
    saveLocalPosts(updated);
  };

  if (isLoading) return <div className="p-4 text-center">Loading...</div>;
  if (error)
    return (
      <div className="p-4 text-center text-red-500">Error fetching posts</div>
    );

  const allPosts = [...localPosts, ...(apiPosts || [])];

  return (
    <div
      className={`${
        darkMode ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-800"
      } min-h-screen transition-colors duration-300`}
    >
      <header
        className={`${
          darkMode ? "bg-gray-800" : "bg-white"
        } flex justify-between items-center p-4 shadow sticky top-0 z-10`}
      >
        {/* Left: Profile Photo + Welcome */}
        <div className="flex items-center gap-3">
          {profilePhoto && (
            <img
              src={profilePhoto}
              alt="Profile"
              className="w-10 h-10 rounded-full object-cover border-2 border-blue-500"
            />
          )}
          <h1 className="text-2xl font-bold">Welcome, {user}</h1>
        </div>

        {/* Right: Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("/profile")}
            className="px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600 flex items-center gap-1"
          >
            Profile
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="px-3 py-1 rounded bg-green-500 text-white hover:bg-green-600"
          >
            {showCreateForm ? "Cancel" : "New Post"}
          </button>

          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </header>

      {showCreateForm && (
        <div className="p-4 max-w-2xl mx-auto">
          <CreatePostForm onAddPost={handleAddPost} />
        </div>
      )}

      <main className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {allPosts.map((post: any) => {
          const isAuthor = post.userId === user;
          const postAuthor =
            post.userId === user
              ? user
              : post.userId === "hashnode"
              ? "Hashnode"
              : `User${post.userId}`;
          const image =
            post.image || `https://picsum.photos/seed/${post.id}/500/300`;

          return (
            <PostCard
              key={post.id}
              id={post.id}
              title={post.title}
              body={post.body}
              postAuthor={postAuthor}
              currentUser={user}
              image={image}
              userId={post.userId}
              onDelete={isAuthor ? handleDelete : undefined}
              onEdit={isAuthor ? handleEdit : undefined}
              darkMode={darkMode}
              enableLikes
              enableComments
              enableBookmarks
              profilePhoto={post.userId === user ? profilePhoto : undefined} // show profile photo for posts
            />
          );
        })}
      </main>
    </div>
  );
}
