import React from "react";
import Header from "../Components/Header";
import { FaLock, FaUserShield, FaDatabase, FaCookie } from "react-icons/fa";

const Privacy = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <Header />

      <div className="max-w-5xl mx-auto px-6 py-16 animate-fadeIn">

       
        <h1 className="text-4xl font-bold text-center mb-12
                       bg-linear-to-r from-violet-400 to-pink-500
                       bg-clip-text text-transparent">
          Privacy Policy
        </h1>

       
        <p className="text-center text-gray-300 mb-14 max-w-3xl mx-auto">
          Your privacy matters to us. This page explains how Digital Music
          collects, uses, and protects your personal information.
        </p>

        <div className="space-y-10">

          
          <div className="bg-neutral-900 p-8 rounded-xl border border-gray-700 
                          shadow-lg hover:shadow-2xl transition hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-4">
              <FaUserShield className="text-violet-400 text-3xl" />
              <h2 className="text-2xl font-semibold">Information We Collect</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              We may collect basic user details such as name, email address,
              browsing activity, and device information to improve your music
              experience.
            </p>
          </div>

         
          <div className="bg-neutral-900 p-8 rounded-xl border border-gray-700 
                          shadow-lg hover:shadow-2xl transition hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-4">
              <FaDatabase className="text-violet-400 text-3xl" />
              <h2 className="text-2xl font-semibold">How We Use Your Data</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Your data helps us personalize content, improve performance,
              troubleshoot issues, and deliver a better overall listening
              experience.
            </p>
          </div>

          
          <div className="bg-neutral-900 p-8 rounded-xl border border-gray-700 
                          shadow-lg hover:shadow-2xl transition hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-4">
              <FaLock className="text-violet-400 text-3xl" />
              <h2 className="text-2xl font-semibold">Data Protection</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              We use security measures to protect your information. However,
              no online platform can guarantee 100% security.
            </p>
          </div>

          
          <div className="bg-neutral-900 p-8 rounded-xl border border-gray-700 
                          shadow-lg hover:shadow-2xl transition hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-4">
              <FaCookie className="text-violet-400 text-3xl" />
              <h2 className="text-2xl font-semibold">Cookies & Tracking</h2>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Digital Music may use cookies to enhance functionality,
              analyze traffic, and remember user preferences.
            </p>
          </div>

        </div>

       
        <p className="text-center text-gray-400 mt-16">
          © 2025 Digital Music • Your privacy, our priority 🔐
        </p>

      </div>
    </div>
  );
};

export default Privacy;
