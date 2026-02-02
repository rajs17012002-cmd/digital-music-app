import React, { useEffect, useState } from "react";
import API from "../api";

const SongsList = () => {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    API.get("/api/songs").then(res => setSongs(res.data));
  }, []);

  return (
    <>
      <h2 className="text-2xl font-bold mb-6">Songs List</h2>

      {songs.map(song => (
        <div key={song.id} className="bg-[#111] p-4 rounded mb-3">
          <p><b>{song.title}</b> - {song.artist}</p>
        </div>
      ))}
    </>
  );
};

export default SongsList;
