import React from "react";
import Maskgroup from "../assets/Mask group.png";
import { Link } from "react-router-dom";
import { IoMusicalNoteOutline } from "react-icons/io5";

const Mainpage = () => {
  return (
    <div className="bg-black py-10 slide-in">

     
      <div className="flex justify-center mb-10">
        <img
          src={Maskgroup}
          alt="Mainpage"
          className="w-[1000px] rounded-2xl shadow-xl hover:scale-105 transition-transform duration-700"
        />
      </div>

     
      <div className="bg-gray-900/60 backdrop-blur-xl text-white py-6 rounded-2xl shadow-lg mx-10">

        
        <div className="flex justify-center gap-16 text-lg font-semibold mb-6">
          <Link
            to="/songs"
            className="flex items-center gap-2 px-4 py-2 hover:text-violet-400 transition-all duration-300"
          >
            Home
          </Link>

          <Link
            to="/songs/playlist"
            className="flex items-center gap-2 px-4 py-2 hover:text-violet-400 transition-all duration-300"
          >
            Playlist <IoMusicalNoteOutline className="text-xl" />
          </Link>
        </div>

        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 px-6">

          {[
            { name: "TamilSongs", link: "/songs/tamilsongs" },
            { name: "TeluguSongs", link: "/songs/telugu" },
            { name: "MalayalamSongs", link: "/songs/malayalam" },
            { name: "HindiSongs", link: "/songs/hindi" },
            { name: "KannadaSongs", link: "/songs/kannada" },
          ].map((item, i) => (
            <Link
              key={i}
              to={item.link}
              className="
                text-white bg-black/80 border border-gray-600 text-center rounded-xl py-3 
                shadow hover:scale-110 hover:border-violet-500 hover:shadow-violet-500/40 
                transition-all duration-300
              "
            >
              {item.name}
            </Link>
          ))}

        </div>
      </div>

    </div>
  );
};

export default Mainpage;
