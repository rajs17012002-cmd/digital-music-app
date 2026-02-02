import React from "react";
import Header from "../Components/Header";
import { FaEnvelope, FaPhoneAlt, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";
import Footer from "../Components/Footer";

const Contact = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <Header />

      <div className="max-w-5xl mx-auto px-6 py-16 animate-fadeIn">

       
        <h1 className="text-4xl font-bold text-center mb-12
                       bg-linear-to-r from-violet-400 to-pink-500 
                       bg-clip-text text-transparent">
          Contact Us
        </h1>

        
        <div className="grid md:grid-cols-2 gap-10">

          
          <div className="space-y-6 bg-neutral-900 p-8 rounded-xl 
                          border border-gray-700 shadow-lg hover:shadow-2xl transition">
            <h2 className="text-2xl font-semibold text-violet-400">
              Get in Touch
            </h2>

            <p className="text-gray-300 leading-relaxed">
              Have questions, suggestions, or copyright concerns?  
              Reach out to us anytime. We’re here to help music lovers!
            </p>

            <div className="space-y-4">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-violet-400 text-xl" />
                <span className="text-gray-300">
                  support@digitalmusic.com
                </span>
              </div>

              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-violet-400 text-xl" />
                <span className="text-gray-300">
                  +91 90000 00000
                </span>
              </div>

            </div>

            
            <div className="flex gap-6 mt-6">
              <a href="#" className="hover:scale-125 transition">
                <FaInstagram className="text-pink-500 text-2xl" />
              </a>
              <a href="#" className="hover:scale-125 transition">
                <FaYoutube className="text-red-600 text-2xl" />
              </a>
              <a href="#" className="hover:scale-125 transition">
                <FaTwitter className="text-blue-400 text-2xl" />
              </a>
            </div>
          </div>

          
          <div className="bg-neutral-900 p-8 rounded-xl 
                          border border-gray-700 shadow-lg hover:shadow-2xl transition">

            <h2 className="text-2xl font-semibold text-violet-400 mb-6">
              Send a Message
            </h2>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-black border border-gray-600 
                           rounded-lg px-4 py-3 focus:outline-none 
                           focus:border-violet-500 transition"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-black border border-gray-600 
                           rounded-lg px-4 py-3 focus:outline-none 
                           focus:border-violet-500 transition"
              />

              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full bg-black border border-gray-600 
                           rounded-lg px-4 py-3 focus:outline-none 
                           focus:border-violet-500 transition resize-none"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-linear-to-r from-violet-600 to-pink-600 
                           hover:opacity-90 py-3 rounded-lg 
                           font-semibold text-lg shadow-md transition-all"
              >
                Send Message
              </button>

            </form>
          </div>

        </div>

        


      </div>
      <Footer/>
    </div>
  );
};

export default Contact;
