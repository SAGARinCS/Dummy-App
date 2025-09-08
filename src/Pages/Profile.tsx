// src/Pages/Profile.tsx
import { useState, useEffect } from "react";
import { useAuthStore } from "../Store/auth";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [bio, setBio] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);

  // Load saved profile from localStorage
  useEffect(() => {
    if (!user) navigate("/login");

    const storedBio = localStorage.getItem(`profileBio_${user}`);
    const storedPhoto = localStorage.getItem(`profilePhoto_${user}`);

    if (storedBio) setBio(storedBio);
    if (storedPhoto) setPhoto(storedPhoto);
  }, [user, navigate]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setPhoto(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    if (!user) return;
    localStorage.setItem(`profileBio_${user}`, bio);
    if (photo) localStorage.setItem(`profilePhoto_${user}`, photo);

    // ✅ Redirect back to feed after save
    navigate("/feed");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-6">
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-center text-gray-800 dark:text-gray-100">
          Profile
        </h1>

        {/* ✅ Show uploaded photo in a circle */}
        <div className="flex justify-center mb-4">
          {photo ? (
            <img
              src={photo}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-2 border-gray-300"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center text-gray-600">
              No Photo
            </div>
          )}
        </div>

        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Upload Photo
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="block w-full text-sm text-gray-500"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            Bio
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:text-gray-100"
            rows={4}
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full py-2 px-4 bg-green-500 hover:bg-green-600 text-white rounded-lg"
        >
          Save Profile
        </button>
      </div>
    </div>
  );
}
