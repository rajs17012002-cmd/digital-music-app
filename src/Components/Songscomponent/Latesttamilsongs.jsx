import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

import Jananayagan from "../../assets/Jananayagan.png";
import Karuppu from "../../assets/Karuppu.jpg";
import DCimg from "../../assets/DC.png";
import Jailer from "../../assets/Jailer.png";
import Kantara from "../../assets/Kantara.png";
import IPL from "../../assets/IPL.png";
import Parasakthi from "../../assets/Parasakthi.png";
import Dude from "../../assets/Dude.jpg";
import Kumki from "../../assets/Kumki.png";
import Yenoindru from "../../assets/Yeno indru.png";
import Maramakka from "../../assets/Maramakka.png";

import BGM from "../../assets/BGM.png";
import ARR from "../../assets/ARRK.jpg";
import Hiphop from "../../assets/HHP4K.jfif";
import Anirudh from "../../assets/Aniruth4K.webp";
import VijayAntony from "../../assets/Vijayantony.png";
import GVP from "../../assets/GVP4K.png";

const songs = [
  { title: "Jana Nayagan", img: Jananayagan, starring: "Vijay, Pooja Hegde, Bobby Deol", music: "Anirudh Ravichander", director: "H. Vinoth" },
  { title: "Karuppu", img: Karuppu, starring: "Suriya, Trisha, R.J.Balaji", music: "Sai Abyankar", director: "RJB" },
  { title: "DC", img: DCimg, starring: "Lokesh Kanagaraj, Wamiqa Gabbi", music: "Anirudh Ravichander", director: "Arun Matheswaran" },
  { title: "Jailer 2", img: Jailer, starring: "Rajinikanth", music: "Anirudh Ravichander", director: "Nelson" },
  { title: "Kantara Chapter 1", img: Kantara, starring: "Rishab Shetty", music: "B. Ajaneesh Loknath", director: "Rishab Shetty" },
  { title: "India Penal Law (IPL)", img: IPL, starring: "Vasan, Kishore, Abhirami", music: "Ashwin Vinayagamoorthy", director: "Singaravel" },
  { title: "Parasakthi", img: Parasakthi, starring: "Sivakarthikeyan, Yogi Babu", music: "G.V Prakash Kumar", director: "Aravind" },
  { title: "Dude", img: Dude, starring: "Pradeep Ranganathan", music: "Sai Abyankar", director: "Keerthiswaran" },
  { title: "Kumki", img: Kumki, starring: "Mathiyazhagan", music: "Nivas K. Prasanna", director: "Prabhu Solomon" },
  { title: "Yeno Indru", img: Yenoindru, starring: "Not Available", music: "Rakhoo", director: "Not Available" },
  { title: "Mara Makka", img: Maramakka, starring: "Rudhu", music: "Rudh", director: "Not Available" },
];

const playlistItems = [
  { id: 1, name: "BGM", img: BGM },
  { id: 2, name: "ARR", img: ARR },
  { id: 3, name: "Anirudh", img: Anirudh },

  { id: 4, name: "Hip Hop Tamizha", img: Hiphop },
  
  { id: 5, name: "Vijay Antony", img: VijayAntony },
  { id: 6, name: "G.V Prakash", img: GVP },
];

const LatesttamilSongs = () => {
  const scrollRef = React.useRef(null);
  const navigate = useNavigate();

  const scroll = (offset) => {
    scrollRef.current.scrollLeft += offset;
  };

  return (
    <div className="w-full bg-black text-white p-5 overflow-x-hidden">

      <h2 className="text-xl font-bold mb-4">Latest Tamil Songs</h2>

      <div className="relative overflow-hidden">

        <button
          onClick={() => scroll(-300)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-gray-900/70 p-2 rounded-full hover:bg-gray-700"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={() => scroll(300)}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-gray-900/70 p-2 rounded-full hover:bg-gray-700"
        >
          <ChevronRight size={24} />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth py-3 w-full"
        >
          {songs.map((song, index) => (
            <div
              key={index}
              onClick={() =>
                navigate(`/songs/${song.title.replace(/ /g, "").toLowerCase()}`)
              }
              className="min-w-[220px] bg-neutral-900 rounded-xl p-3 shadow-md hover:shadow-xl hover:scale-105 transition-all cursor-pointer"
            >
              <img
                src={song.img}
                alt={song.title}
                className="w-full h-40 object-cover rounded-lg mb-3"
              />
              <h3 className="font-semibold text-lg">{song.title}</h3>
              <p className="opacity-80 text-xs">Starring: {song.starring}</p>
              <p className="opacity-80 text-xs">Music: {song.music}</p>
              <p className="opacity-80 text-xs">Director: {song.director}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate("/songs/Tamilsongs")}
          className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white"
        >
          Go to Songs Page
        </button>
      </div>

      <div className="mt-10">
        <h1 className="text-2xl font-semibold mb-6">Top Artist</h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
          {playlistItems.map((item) => (
            <Link key={item.id} to={`/artist/${item.id}`}>
              <div className="hover:scale-105 transition cursor-pointer">
                <img
                  src={item.img}
                  className="w-full h-56 object-cover rounded-lg"
                />
                <p className="text-center mt-2 font-semibold">{item.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

    </div>
  );
};

export default LatesttamilSongs;
