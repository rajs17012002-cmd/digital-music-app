import React, { useState } from "react";
import axios from "axios";

const AdminUpload = () => {
  const [form, setForm] = useState({
    title: "",
    artist: "",
    music: "",
    director: ""
  });

  const [poster, setPoster] = useState(null);
  const [audio128, setAudio128] = useState(null);
  const [audio320, setAudio320] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadSong = async (e) => {
    e.preventDefault();

    if (
      !form.title ||
      !form.artist ||
      !form.music ||
      !form.director ||
      !poster ||
      !audio128 ||
      !audio320
    ) {
      alert("❌ Please fill all fields and upload all files");
      return;
    }

    const data = new FormData();
    data.append("title", form.title);
    data.append("artist", form.artist);
    data.append("music", form.music);
    data.append("director", form.director);
    data.append("poster", poster);
    data.append("audio128", audio128);
    data.append("audio320", audio320);

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/uploadSong", data, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("🎉 Song uploaded successfully!");

      setForm({ title: "", artist: "", music: "", director: "" });
      setPoster(null);
      setAudio128(null);
      setAudio320(null);
    } catch (error) {
      console.error(error);
      alert("❌ Upload failed. Check backend or file size.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-black via-zinc-900 to-black flex items-center justify-center px-4">

      <form
        onSubmit={uploadSong}
        className="w-full max-w-3xl bg-zinc-900/80 backdrop-blur-xl
                   border border-zinc-700 rounded-2xl p-10
                   shadow-[0_0_40px_rgba(0,0,0,0.8)]
                   animate-[fadeSlide_0.7s_ease-out]"
      >
        <h1 className="text-3xl font-bold text-center text-gray-200 mb-8 tracking-wide">
          🎧 Admin Song Upload
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Song Title"
            className="input-style"
          />

          <input
            value={form.artist}
            onChange={(e) => setForm({ ...form, artist: e.target.value })}
            placeholder="Artist Name"
            className="input-style"
          />

          <input
            value={form.director}
            onChange={(e) => setForm({ ...form, director: e.target.value })}
            placeholder="Director"
            className="input-style"
          />

          <input
            value={form.music}
            onChange={(e) => setForm({ ...form, music: e.target.value })}
            placeholder="Music Director"
            className="input-style"
          />
        </div>

        <div className="mt-7 space-y-5">

          <div>
            <label className="label-style">Poster Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPoster(e.target.files[0])}
              className="file-style"
            />
          </div>

          <div>
            <label className="label-style">Audio 128kbps</label>
            <input
              type="file"
              accept="audio/*"
              onChange={(e) => setAudio128(e.target.files[0])}
              className="file-style"
            />
          </div>

          <div>
            <label className="label-style">Audio 320kbps</label>
            <input
              type="file"
              accept="audio/*"
              onChange={(e) => setAudio320(e.target.files[0])}
              className="file-style"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-10 w-full py-3 rounded-lg
                     bg-gray-200 text-black text-lg font-semibold
                     hover:bg-white transition-all duration-300
                     active:scale-95 disabled:opacity-50"
        >
          {loading ? "Uploading..." : "⬆ Upload Song"}
        </button>
      </form>

      {/* Tailwind Custom Animations */}
      <style>
        {`
          @keyframes fadeSlide {
            0% {
              opacity: 0;
              transform: translateY(30px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .input-style {
            width: 100%;
            padding: 12px;
            background: #000;
            border: 1px solid #3f3f46;
            border-radius: 0.5rem;
            color: #e5e7eb;
            outline: none;
            transition: all 0.3s;
          }
          .input-style:focus {
            border-color: #a1a1aa;
            box-shadow: 0 0 0 2px rgba(161,161,170,0.3);
          }
          .label-style {
            display: block;
            margin-bottom: 6px;
            color: #d4d4d8;
            font-weight: 500;
          }
          .file-style {
            width: 100%;
            color: #e5e7eb;
          }
        `}
      </style>
    </div>
  );
};

export default AdminUpload;
