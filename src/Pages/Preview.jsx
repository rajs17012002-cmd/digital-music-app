import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const Preview = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <Header />

      <div className="max-w-5xl mx-auto px-6 py-16 animate-fadeIn">

        
        <h1 className="text-4xl font-bold text-center mb-12 
                       bg-linear-to-r from-violet-400 to-pink-500 
                       bg-clip-text text-transparent">
          Preview
        </h1>

        
        <div className="space-y-10">

          
          <section className="bg-neutral-900 border border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-2xl transition">
            <h2 className="text-2xl font-semibold mb-3 text-violet-400">
              Welcome to Digital Music
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Digital Music is your personal world of sound and rhythm. 
              We bring together music across various genres, artists, 
              and moods, making it easy for you to discover, explore, 
              and enjoy your favorite tracks anytime, anywhere.
            </p>
          </section>

          
          <section className="bg-neutral-900 border border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-2xl transition">
            <h2 className="text-xl font-semibold mb-2 text-violet-400">
              Personalized Playlists
            </h2>
            <p className="text-gray-300">
              Get recommendations based on your mood, listening history,
              and favorite artists.
            </p>
          </section>

          
          <section className="bg-neutral-900 border border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-2xl transition">
            <h2 className="text-xl font-semibold mb-2 text-violet-400">
              Wide Range of Music
            </h2>
            <p className="text-gray-300">
              Explore playlists from Tamil, Telugu, Hindi, Malayalam,
              Kannada, and more.
            </p>
          </section>

          
          <section className="bg-neutral-900 border border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-2xl transition">
            <h2 className="text-xl font-semibold mb-2 text-violet-400">
              Top Artists & New Voices
            </h2>
            <p className="text-gray-300">
              Discover both famous and rising artists with fresh content.
            </p>
          </section>

          
          <section className="bg-neutral-900 border border-gray-700 rounded-xl p-6 shadow-lg hover:shadow-2xl transition">
            <h2 className="text-xl font-semibold mb-2 text-violet-400">
              Offline Mode
            </h2>
            <p className="text-gray-300">
              Download your favorite tracks and listen anytime without
              an internet connection.
            </p>
          </section>

         
          <section className="bg-linear-to-r from-violet-900 to-purple-900 
                              border border-violet-600 rounded-xl p-6 shadow-xl">
            <h2 className="text-2xl font-semibold mb-3">
              Why You'll Love It
            </h2>
            <ul className="list-disc list-inside text-gray-200 space-y-2">
              <li>Simple and intuitive interface</li>
              <li>Fast loading & smooth playback</li>
              <li>Curated playlists and trending tracks</li>
              <li>Designed for true music lovers</li>
            </ul>
          </section>

          
          <section className="bg-neutral-900 border border-gray-700 rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-semibold mb-3 text-violet-400">
              Features
            </h2>
            <ul className="space-y-2 text-gray-300">
              <li>🎵 High-quality audio streaming</li>
              <li>🎧 Artist & album-based discovery</li>
              <li>📥 Download options</li>
              <li>📱 Responsive design for all devices</li>
            </ul>
          </section>

          
          <section className="bg-neutral-900 border border-gray-700 rounded-xl p-6 shadow-lg">
            <h2 className="text-2xl font-semibold mb-3 text-violet-400">
              Community Vibes
            </h2>
            <p className="text-gray-300">
              Join thousands of music lovers exploring new beats daily.
              Share playlists, follow artists, and stay updated with
              trending hits.
            </p>
          </section>

        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default Preview;
