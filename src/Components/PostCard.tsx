import { useState, useEffect } from "react";
import { Bookmark, BookmarkCheck, Heart } from "lucide-react"; // ✅ icon import

interface PostCardProps {
  id: number;
  title: string;
  body: string;
  postAuthor: string;
  currentUser: string;
  image?: string;
  userId: string;
  onDelete?: (id: number) => void;
  onEdit?: (id: number, title: string, body: string, image?: string) => void;
  darkMode: boolean;
  enableLikes?: boolean;
  enableComments?: boolean;
  enableBookmarks?: boolean;
  profilePhoto?: string; // ✅ new prop
}

export default function PostCard({
  id,
  title,
  body,
  postAuthor,
  currentUser,
  image,
  userId,
  onDelete,
  onEdit,
  darkMode,
  enableLikes = false,
  enableComments = false,
  enableBookmarks = false,
  profilePhoto, // ✅ destructure
}: PostCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editBody, setEditBody] = useState(body);
  const [editImage, setEditImage] = useState(image || "");

  const interactionKey = `interactions_${currentUser}`;

  const [likes, setLikes] = useState<number>(0);
  const [liked, setLiked] = useState<boolean>(false);
  const [comments, setComments] = useState<string[]>([]);
  const [newComment, setNewComment] = useState("");
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem(interactionKey) || "{}");
    if (savedData[id]) {
      setLikes(savedData[id].likes || 0);
      setLiked(savedData[id].liked || false);
      setComments(savedData[id].comments || []);
      setBookmarked(savedData[id].bookmarked || false);
    }
  }, [id, interactionKey]);

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem(interactionKey) || "{}");
    savedData[id] = { likes, liked, comments, bookmarked };
    localStorage.setItem(interactionKey, JSON.stringify(savedData));
  }, [likes, liked, comments, bookmarked, interactionKey, id]);

  const handleLike = () => {
    setLiked(!liked);
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    setComments([...comments, `${currentUser}: ${newComment}`]);
    setNewComment("");
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
  };

  const handleSaveEdit = () => {
    if (onEdit) onEdit(id, editTitle, editBody, editImage);
    setIsEditing(false);
  };

  const cardBg = darkMode
    ? "bg-gray-800 text-gray-100"
    : "bg-white text-gray-900";
  const inputBg = darkMode
    ? "bg-gray-700 text-gray-100"
    : "bg-gray-100 text-gray-900";

  return (
    <div
      className={`rounded-2xl shadow-md overflow-hidden relative ${cardBg} transition`}
    >
      {/* Profile photo + Bookmark Icon */}
      <div className="absolute top-3 left-3 flex items-center gap-2">
        {profilePhoto && (
          <img
            src={profilePhoto}
            alt={`${postAuthor} profile`}
            className="w-8 h-8 rounded-full object-cover border-2 border-white dark:border-gray-800"
          />
        )}
      </div>
      {enableBookmarks && (
        <button
          onClick={handleBookmark}
          className="absolute top-3 right-3 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          {bookmarked ? (
            <BookmarkCheck className="w-5 h-5 text-yellow-400" />
          ) : (
            <Bookmark className="w-5 h-5 text-gray-500" />
          )}
        </button>
      )}

      {/* Post Image */}
      {image && (
        <img src={image} alt={title} className="w-full h-48 object-cover" />
      )}

      <div className="p-4">
        {isEditing ? (
          <>
            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className={`w-full mb-2 p-2 rounded ${inputBg}`}
            />
            <textarea
              value={editBody}
              onChange={(e) => setEditBody(e.target.value)}
              className={`w-full mb-2 p-2 rounded ${inputBg}`}
            />
            <input
              value={editImage}
              onChange={(e) => setEditImage(e.target.value)}
              placeholder="Image URL"
              className={`w-full mb-2 p-2 rounded ${inputBg}`}
            />
            <div className="flex gap-2">
              <button
                onClick={handleSaveEdit}
                className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-xl font-semibold mb-1">{title}</h2>
            <p className="text-sm mb-2">{body}</p>
            <p className="text-xs text-gray-400">by {postAuthor}</p>
          </>
        )}

        {/* Action buttons */}
        <div className="flex flex-wrap gap-3 mt-3 items-center">
          {enableLikes && (
            <button
              onClick={handleLike}
              className="flex items-center gap-1 px-3 py-1 rounded shadow bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
            >
              <Heart
                className={`w-5 h-5 ${
                  liked ? "fill-red-500 text-red-500" : "text-gray-500"
                }`}
              />
              <span className="text-sm">{likes}</span>
            </button>
          )}

          {onEdit && !isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1 bg-indigo-500 text-white rounded shadow hover:bg-indigo-600"
            >
              ✏️ Edit
            </button>
          )}

          {onDelete && (
            <button
              onClick={() => onDelete(id)}
              className="px-3 py-1 bg-red-500 text-white rounded shadow hover:bg-red-600"
            >
              🗑 Delete
            </button>
          )}
        </div>

        {/* Comments */}
        {enableComments && (
          <div className="mt-4">
            <h3 className="text-sm font-semibold mb-2">Comments</h3>
            <div className="space-y-1 max-h-28 overflow-y-auto">
              {comments.map((c, idx) => (
                <p
                  key={idx}
                  className="text-xs bg-gray-200 dark:bg-gray-700 rounded px-2 py-1"
                >
                  {c}
                </p>
              ))}
            </div>
            <div className="flex mt-2 gap-2">
              <input
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                className={`flex-1 p-2 rounded ${inputBg}`}
              />
              <button
                onClick={handleAddComment}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Add
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
  