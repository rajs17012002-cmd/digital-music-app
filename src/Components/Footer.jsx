import React from "react";
import { FaYoutube, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#111] text-gray-300 py-10 mt-10 border-t border-gray-700">

      
      <div className="text-center mb-6">
        <Link to="/preview">
        <p className="text-blue-400 font-semibold cursor-pointer hover:underline inline-block mx-3">
          Preview
        </p></Link>
        <span className="text-gray-500">———</span>
        <Link to="/about">
        <p className="text-blue-400 font-semibold cursor-pointer hover:underline inline-block mx-3">
          Disclaimer
        </p></Link>
      </div>

     
      <div className="text-center mb-8">
        <h3 className="text-lg font-semibold text-blue-300">Contact Us</h3>
        <p>Email : <span className="text-gray-400">support@digitalmusic.com</span></p>
        <p>Website : <span className="text-gray-400">www.Digitalmusic.cm</span></p>
      </div>

      
      <h3 className="text-center text-lg font-semibold text-blue-300 mb-4">
        Follow Us
      </h3>

    
      <div className="flex justify-center gap-8 mb-6">

       
        <a
          href="https://www.youtube.com"
          target="_blank"
          className="p-4 bg-[#1b1b1b] rounded-full text-red-500 text-4xl 
          hover:scale-125 hover:shadow-red-500/40 hover:shadow-lg transition-all duration-300"
        >
          <FaYoutube />
        </a>

        
        <a
          href="https://www.instagram.com"
          target="_blank"
          className="p-4 bg-[#1b1b1b] rounded-full text-pink-500 text-4xl 
          hover:scale-125 hover:shadow-pink-500/40 hover:shadow-lg transition-all duration-300"
        >
          <FaInstagram />
        </a>

        
        <a
          href="https://twitter.com"
          target="_blank"
          className="p-4 bg-[#1b1b1b] rounded-full text-blue-400 text-4xl 
          hover:scale-125 hover:shadow-blue-400/40 hover:shadow-lg transition-all duration-300"
        >
          <FaTwitter />
        </a>

       
        <a
          href="https://wa.me/919000000000" 
          target="_blank"
          className="p-4 bg-[#1b1b1b] rounded-full text-green-400 text-4xl 
          hover:scale-125 hover:shadow-green-400/40 hover:shadow-lg transition-all duration-300"
        >
          <FaWhatsapp />
        </a>
      </div>

     
      <div className="text-center text-gray-400 text-sm">
        <p>With ❤️ from Digital Music Team.</p>
        <p>All Rights Reserved. Protected.</p>

        <p className="mt-4 text-gray-500">
          © <span className="text-blue-400 font-semibold">Raj Selvakumar</span> — 2025
        </p>
      </div>
    </footer>
  );
};

export default Footer;
