import React, { useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaPlay, FaDownload, FaChevronDown, FaMusic } from "react-icons/fa";
import Header from "../Header";

const BASE_URL = "http://localhost:5000/uploads";

const ARTISTS = {
  1: {
    name: "BGM",
    image: "../src/assets/BGM5.jfif",
    description:
      "Tamil Background Music plays a powerful role in enhancing storytelling and emotional depth in cinema. It helps build tension, elevate action sequences, and intensify emotional moments without the use of lyrics. Tamil BGMs are known for their strong thematic presence, often becoming iconic and instantly recognizable. With a blend of classical elements, modern electronic sounds, and orchestral arrangements, Tamil BGMs leave a lasting impact on audiences and significantly contribute to the overall cinematic experience.",
    songs: [
      {
        id: 1,
        title: "Baddass",
        audio320: "1767076931266-Badass-MassTamilan.dev.mp3",
        audio128: "1767076931266-Badass-MassTamilan.dev.mp3",
      },
      {
        id: 2,
        title: "Jailer2 Hukum",
        audio320: "1768887439350-Hukum-Reloaded-MassTamilan.dev.mp3",
        audio128: "1768887439350-Hukum-Reloaded-MassTamilan.dev.mp3",
      },
      {
        id: 3,
        title: "Ravana Mavan da",
        audio320: "1767764197995-Raavana-Mavandaa-MassTamilan.dev.mp3",
        audio128: "1767764197995-Raavana-Mavandaa-MassTamilan.dev.mp3",
      },
      {
        id: 4,
        title: "Ain't Nobody",
        audio320: "1765954954942-Ain't Nobody.mp3",
        audio128: "1765954954942-Ain't Nobody.mp3",
      },
    ],
  },
  2: {
    name: "AR.RAHMAN",
    image: "../src/assets/ARRK.jpg",
    description:
      "A. R. Rahman is an internationally acclaimed music composer and an Academy Award winner who revolutionized Indian film music. Known for his deep understanding of melody and rhythm, he seamlessly blends Indian classical music with global sounds and modern technology. His compositions are rich in emotion, innovation, and spiritual depth, making them timeless and universally appealing. Rahman’s music transcends language and cultural boundaries, earning him global recognition and respect.",
    songs: [
      {
        id: 1,
        title: "Enthirsa Logathu Sundhariye",
        audio320:
          "1770007743928-Endhira-Logathu-Sundhariye-MassTamilan.com.mp3",
        audio128:
          "1770007743928-Endhira-Logathu-Sundhariye-MassTamilan.com.mp3",
      },
      {
        id: 2,
        title: "Thalli Pogathey",
        audio320: "1770007539372-Thalli-Pogathey.mp3",
        audio128: "1770007539372-Thalli-Pogathey.mp3",
      },
      {
        id: 3,
        title: "Mayiliragae",
        audio320: "1770007274688-Mayiliragae-MassTamilan.com.mp3",
        audio128: "1770007274688-Mayiliragae-MassTamilan.com.mp3",
      },
      {
        id: 4,
        title: "Unnaal Unnaal",
        audio320: "1770007154414-Unnaal-Unnaal.mp3",
        audio128: "1770007154414-Unnaal-Unnaal.mp3",
      },
      {
        id: 5,
        title: "Mei Nigara",
        audio320: "1770007637631-Mei-Nigara.mp3",
        audio128: "1770007637631-Mei-Nigara.mp3",
      },
    ],
  },
  3: {
    name: "Anirudh Ravichander",
    image: "../src/assets/Aniruth4k.webp",
    description:
      "Anirudh Ravichander is one of the most influential composers of the contemporary Tamil music industry. He is widely known for his high-energy background scores and chart-topping songs that resonate strongly with the youth. His music adds mass appeal to films, especially through powerful hero themes and dynamic soundtracks. By blending modern beats with catchy melodies, Anirudh has created a distinct musical style that dominates today’s cinema.",
    songs: [
      {
        id: 1,
        title: "Baddass",
        audio320: "1767076931266-Badass-MassTamilan.dev.mp3",
        audio128: "1767076931266-Badass-MassTamilan.dev.mp3",
      },
      {
        id: 2,
        title: "Jailer2 Hukum",
        audio320: "1768887439350-Hukum-Reloaded-MassTamilan.dev.mp3",
        audio128: "1768887439350-Hukum-Reloaded-MassTamilan.dev.mp3",
      },
      {
        id: 3,
        title: "Ravana Mavan da",
        audio320: "1767764197995-Raavana-Mavandaa-MassTamilan.dev.mp3",
        audio128: "1767764197995-Raavana-Mavandaa-MassTamilan.dev.mp3",
      },
      {
        id: 4,
        title: "Ain't Nobody",
        audio320: "1765954954942-Ain't Nobody.mp3",
        audio128: "1765954954942-Ain't Nobody.mp3",
      },
      {
        id: 5,
        title: "Thalapathy Kacheri",
        audio320: "1765782742797-Thalapathy Kacheri.mp3",
        audio128: "1765782742797-Thalapathy Kacheri.mp3",
      },
    ],
  },
  4: {
    name: "Hip Hop Tamizha",
    image: "/src/assets/HHP4K.jfif",
    description: "Independent Tamil rap pioneers connecting youth and culture.",
    songs: [],
  },

  5: {
    name: "Vijay Antony",
    image: "/src/assets/VijayAntony4K.jpg",
    description:
      "Composer known for emotional melodies and experimental sound.",
    songs: [],
  },

  6: {
    name: "G. V. Prakash Kumar",
    image: "/src/assets/GVP4K.png",
    description: "Emotion-driven cinematic music with strong storytelling.",
    songs: [],
  },
};

const ArtistPage = () => {
  const { id } = useParams();
  const artist = ARTISTS[id];

  const audioRef = useRef(null);
  const [showPlayer, setShowPlayer] = useState(false);

  const showComingSoon = ["4", "5", "6"].includes(id);

  if (!artist) {
    return (
      <div className="min-h-screen bg-black text-white p-10">
        <h1 className="text-2xl font-bold">Artist Not Found</h1>
        <Link to="/" className="text-violet-400 underline">
          Go Home
        </Link>
      </div>
    );
  }

  const playSong = (file) => {
    setShowPlayer(true);
    setTimeout(() => {
      if (!audioRef.current) return;
      audioRef.current.src = `${BASE_URL}/${file}`;
      audioRef.current.play();
    }, 0);
  };

  const downloadSong = (file) => {
    window.open(`${BASE_URL}/${file}`, "_blank");
  };

  return (
    <div className="bg-black">
      <Header />

      <div className="min-h-screen bg-black text-white pb-28">
        <div className="px-6 pt-8">
          <p className="text-sm text-gray-400">
            <Link to="/" className="hover:underline">
              Home
            </Link>{" "}
            • {artist.name}
          </p>
        </div>

        <div className="w-full h-[600px] mt-4 relative">
          <img
            src={artist.image}
            alt={artist.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 flex items-end">
            <div className="p-6">
              <h1 className="text-4xl font-bold">{artist.name}</h1>
              <p className="text-gray-300 mt-2 max-w-2xl">
                {artist.description}
              </p>
            </div>
          </div>
        </div>

        {/* ✅ COMING SOON ONLY FOR 4,5,6 */}
        {showComingSoon && (
          <div className="flex flex-col items-center justify-center text-center mt-24 animate-pulse">
            <FaMusic className="text-6xl text-gray-500 mb-6" />
            <h2 className="text-3xl font-bold">Songs Coming Soon</h2>
            <p className="text-gray-400 mt-3 max-w-xl">
              We are curating the best tracks for this artist. Stay tuned 🎶
            </p>
          </div>
        )}

        {/* ✅ SONG LIST ONLY FOR BGM, ARR, ANIRUDH */}
        {!showComingSoon && (
          <div className="px-6 mt-10">
            <h2 className="text-2xl font-semibold mb-6">
              Popular Songs
            </h2>

            {artist.songs.map((song, index) => (
              <div
                key={song.id}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between
                           bg-[#111] px-5 py-4 rounded-lg mb-4 gap-4
                           transition hover:bg-zinc-800"
              >
                <div className="flex items-center gap-4">
                  <span className="text-gray-400">{index + 1}</span>
                  <p className="font-medium">{song.title}</p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => playSong(song.audio320)}
                    className="bg-violet-600 hover:bg-violet-700
                               px-4 py-2 rounded-lg flex items-center gap-2"
                  >
                    <FaPlay /> Play
                  </button>

                  <button
                    onClick={() => downloadSong(song.audio320)}
                    className="bg-green-600 hover:bg-green-700
                               px-4 py-2 rounded-lg flex items-center gap-2"
                  >
                    <FaDownload /> 320kbps
                  </button>

                  <button
                    onClick={() => downloadSong(song.audio128)}
                    className="bg-blue-600 hover:bg-blue-700
                               px-4 py-2 rounded-lg flex items-center gap-2"
                  >
                    <FaDownload /> 128kbps
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {showPlayer && (
          <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#111] border-t border-gray-700 px-6 py-3">
            <div className="flex items-center gap-4">
              <audio ref={audioRef} controls className="w-full" />
              <button
                onClick={() => setShowPlayer(false)}
                className="text-gray-300 hover:text-white"
              >
                <FaChevronDown size={22} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArtistPage;
