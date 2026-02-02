import React, { useState } from "react";
import Header from "../Header";
import LatesttamilSongs from "../Songscomponent/Latesttamilsongs";
import KantaraImg from "../../assets/Kantara4k.jpg";

const Kantara = () => {
  const [showPlayer, setShowPlayer] = useState(false);

  const audio128 = "1768888023918-Vaenguzhalil Ezhaindayadi.mp3";
  const audio320 = "1768888023918-Vaenguzhalil Ezhaindayadi.mp3";

  return (
    <div className="bg-black min-h-screen">
      <Header />
      <div className="text-gray-50 flex relative left-8 top-4">
            <a href="/songs/tamilsongs">Back</a>
        </div>


      <div className="max-w-5xl mx-auto p-4 md:p-6 mt-10 bg-black rounded-2xl shadow-xl border-4 border-gray-700">

        

        
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-6 text-center drop-shadow-lg">
          Kantara
        </h1>

        
        <div className="flex justify-center mb-8">
          <img
            src={KantaraImg}
            alt="Kantara Movie Poster"
            className="w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96 rounded-xl shadow-2xl 
                       hover:scale-105 transition duration-500 object-cover"
          />
        </div>

        
        <div className="text-white flex flex-col items-center">

         
          <h2 className="text-2xl font-bold mb-4 underline decoration-violet-500">
            Movie Information
          </h2>

          <div className="space-y-3 text-lg text-center">
            <p><strong className="text-violet-400">Title:</strong> Veanguzhalil Ezhaindayadi</p>
            <p><strong className="text-violet-400">Starring:</strong> Rishabshetty,Rukmini</p>
            <p><strong className="text-violet-400">Music:</strong> Ajaneesh</p>
            <p><strong className="text-violet-400">Director:</strong> Rishab shetty</p>
            <p><strong className="text-violet-400">Downloads:</strong> 65,650+</p>
          </div>

        
          <button
            onClick={() => setShowPlayer(!showPlayer)}
            className="mt-6 bg-green-600 hover:bg-green-700 py-3 px-6 rounded-xl 
                       text-xl font-semibold shadow-md transition-all w-full sm:w-2/3 md:w-1/2"
          >
            🎵 {showPlayer ? "Hide Player" : "Play Song"}
          </button>

          
          {showPlayer && (
            <div className="mt-4 p-4 bg-neutral-800 border border-gray-700 rounded-xl 
                            shadow-lg animate-fadeIn w-full sm:w-2/3 md:w-1/2">
              <h3 className="text-lg font-semibold mb-2 text-center">
                Now Playing: Vaenguzhalil Ezhaindayadi
              </h3>

              <audio controls autoPlay className="w-full">
                <source
                  src={`http://localhost:5000/uploads/${audio128}`}
                  type="audio/mp3"
                />
              </audio>
            </div>
          )}

          
          <div className="mt-8 border border-gray-700 p-5 rounded-xl bg-neutral-800 
                          shadow-lg w-full sm:w-2/3 md:w-1/2">

            <h3 className="text-xl font-semibold mb-4 text-center">
              Download Song
            </h3>

            <div className="flex flex-col gap-4">

              <a
                href={`http://localhost:5000/uploads/${audio128}`}
                download
                className="bg-red-900 hover:bg-red-800 py-3 px-5 rounded-lg 
                           text-white font-semibold flex justify-between items-center 
                           transition-all shadow-md"
              >
                <span>128Kbps</span>
                <span>(3.1 MB)</span>
              </a>

              <a
                href={`http://localhost:5000/uploads/${audio320}`}
                download
                className="bg-red-900 hover:bg-red-800 py-3 px-5 rounded-lg 
                           text-white font-semibold flex justify-between items-center 
                           transition-all shadow-md"
              >
                <span>320Kbps</span>
                <span>(6.2 MB)</span>
              </a>

            </div>
          </div>

        </div>
      </div>

      
      <div className="mt-16 p-4 md:p-6">
        <h2 className="text-3xl text-white font-bold mb-4">More Songs</h2>
        <LatesttamilSongs />
      </div>
    </div>
  );
};

export default Kantara;
