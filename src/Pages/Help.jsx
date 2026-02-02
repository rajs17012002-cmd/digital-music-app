import React from "react";
import Header from "../Components/Header";
import { FaQuestionCircle, FaMusic, FaDownload, FaUserShield } from "react-icons/fa";
import { Link } from "react-router-dom";
import Footer from "../Components/Footer";

const Help = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <Header />

      <div className="max-w-5xl mx-auto px-6 py-16 animate-fadeIn">

        
        <h1
          className="text-4xl font-bold text-center mb-12
                     bg-linear-to-r from-violet-400 to-pink-500 
                     bg-clip-text text-transparent"
        >
          Help & Support
        </h1>

        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-16">
          Need assistance with Digital Music?  
          Find answers to common questions below or reach out to our support team.
        </p>

        
        <div className="space-y-10">

         
          <div className="bg-neutral-900 p-8 rounded-xl border border-gray-700 
                          shadow-lg hover:shadow-2xl transition">
            <div className="flex items-center gap-4 mb-4">
              <FaMusic className="text-violet-400 text-2xl" />
              <h2 className="text-2xl font-semibold">Playing Songs</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Click on any song card to open its page.  
              Press the <span className="text-violet-400 font-semibold">Play Song</span> button to
              start streaming. Make sure your internet connection is active.
            </p>
          </div>

          
          <div className="bg-neutral-900 p-8 rounded-xl border border-gray-700 
                          shadow-lg hover:shadow-2xl transition">
            <div className="flex items-center gap-4 mb-4">
              <FaDownload className="text-violet-400 text-2xl" />
              <h2 className="text-2xl font-semibold">Downloading Songs</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Available download options include 
              <span className="text-violet-400 font-semibold"> 128kbps </span> 
              and 
              <span className="text-violet-400 font-semibold"> 320kbps</span>.
              Tap the download button to save the file for personal use only.
            </p>
          </div>

          
          <div className="bg-neutral-900 p-8 rounded-xl border border-gray-700 
                          shadow-lg hover:shadow-2xl transition">
            <div className="flex items-center gap-4 mb-4">
              <FaQuestionCircle className="text-violet-400 text-2xl" />
              <h2 className="text-2xl font-semibold">Account & Navigation</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Use the search bar to quickly find songs, artists, or albums.  
              Navigation menus help you explore categories like Tamil, Hindi, Telugu, and more.
            </p>
          </div>

          
          <div className="bg-neutral-900 p-8 rounded-xl border border-gray-700 
                          shadow-lg hover:shadow-2xl transition">
            <div className="flex items-center gap-4 mb-4">
              <FaUserShield className="text-violet-400 text-2xl" />
              <h2 className="text-2xl font-semibold">Copyright & Safety</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Digital Music respects copyright laws.  
              If you notice any copyright-related issue, please contact our support team immediately.
            </p>
          </div>

        </div>

        
        <p className="text-center text-gray-400 mt-16">
          Still need help? Visit the Contact page or email us at  
          <Link to="/contact" className="text-violet-400 underline mx-1">
          <span className="text-violet-400"> support@digitalmusic.com</span>
            </Link>for further assistance.
        </p>

      </div>
      <Footer/>
    </div>
  );
};

export default Help;
