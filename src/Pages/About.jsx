import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const About = () => {
  return (
    <div className="bg-black">
        <Header/>
    <div className="bg-black min-h-screen text-white px-6 py-12">

     
      <div className="max-w-5xl mx-auto text-center mb-12 animate-fadeIn">
        <h1 className="text-4xl font-bold mb-4 text-violet-400">
          About – Digital Music
        </h1>
        <p className="text-gray-300 text-lg leading-relaxed">
          Digital Music is an online platform created to make music discovery
          simple, enjoyable, and accessible for everyone. Our goal is to provide
          users with a clean and easy-to-use interface where they can explore
          songs, playlists, artists, and audio content across different genres.
        </p>
      </div>

      
      <div className="max-w-5xl mx-auto bg-neutral-900 border border-gray-700 rounded-2xl p-8 mb-12 shadow-lg animate-slideUp">
        <h2 className="text-2xl font-semibold mb-6 text-green-400">
          We Focus On Delivering
        </h2>

        <ol className="list-decimal list-inside space-y-3 text-gray-200">
          <li className="hover:text-white transition">
            Smooth navigation and quick music access
          </li>
          <li className="hover:text-white transition">
            High-quality audio experience
          </li>
          <li className="hover:text-white transition">
            Regularly updated playlists and categories
          </li>
          <li className="hover:text-white transition">
            A user-friendly interface for all age groups
          </li>
        </ol>

        <p className="text-gray-300 mt-6 leading-relaxed">
          Digital Music is designed for personal entertainment purposes. We aim
          to create a space where music lovers can enjoy their favourite songs
          anytime, anywhere.
        </p>
      </div>

      
      <div className="max-w-5xl mx-auto bg-neutral-900 border border-red-700/40 rounded-2xl p-8 shadow-lg animate-slideUp delay-150">

        <h1 className="text-3xl font-bold mb-6 text-red-400">
          Disclaimer – Digital Music
        </h1>

        <ol className="space-y-5 text-gray-300">

          <li>
            <h3 className="font-semibold text-white mb-1">
              1. Content Ownership
            </h3>
            <p>
              Digital Music does not claim ownership of any songs, audio files,
              or artist content unless specifically stated. All copyrights
              belong to their respective owners.
            </p>
          </li>

          <li>
            <h3 className="font-semibold text-white mb-1">
              2. For Personal Use Only
            </h3>
            <p>
              Music and content available on this platform are provided for
              personal, non-commercial use. Users should not download,
              redistribute, or reuse content without permission.
            </p>
          </li>

          <li>
            <h3 className="font-semibold text-white mb-1">
              3. Accuracy of Information
            </h3>
            <p>
              While we try to provide accurate song information, some details
              may be incorrect or outdated. We do not guarantee completeness.
            </p>
          </li>

          <li>
            <h3 className="font-semibold text-white mb-1">
              4. Third-Party Links
            </h3>
            <p>
              Our platform may include links to external music sources. We are
              not responsible for their content or actions.
            </p>
          </li>

          <li>
            <h3 className="font-semibold text-white mb-1">
              5. No Liability
            </h3>
            <p>
              Digital Music is not responsible for any data loss, device issues,
              or damages caused while using the platform.
            </p>
          </li>

          <li>
            <h3 className="font-semibold text-white mb-1">
              6. Copyright Issues
            </h3>
            <p>
              If you believe any content violates copyright laws, please
              contact us immediately. We will take necessary action.
            </p>
          </li>

        </ol>
      </div>

    </div>
    <Footer/>
    </div>
  );
};

export default About;
