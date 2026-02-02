import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { FaChevronDown } from "react-icons/fa";
import Logo1 from "../assets/Logo1.png";

const Header = ({ onSearch }) => {
  const [openMenu, setOpenMenu] = useState(false);
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    if (e.key === "Enter" && query.trim()) {
      onSearch(query);
    }
  };

  return (
    <header className="bg-linear-to-r from-purple-900 to-violet-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        
        <div className="h-25 flex items-center justify-between gap-4">

          
          <Link to="/" className="flex items-center shrink-0">
            <img
              src={Logo1}
              alt="Digital Music"
              className="h-20 sm:h-26 w-auto object-contain
                         transition-transform duration-300 hover:scale-105"
            />
          </Link>

          
          <div className="flex-1 flex items-center justify-center sm:hidden">
            <h1 className="text-white text-sm font-bold text-center leading-tight">
              Digital Music
            </h1>
          </div>

          
          <div className="flex-1 hidden sm:flex flex-col justify-center gap-2">

            <div className="flex items-center justify-center">
              <h1 className="text-white text-lg md:text-xl font-bold tracking-wide text-center">
                Digital Music
                <span className="block text-xs md:text-sm font-normal text-gray-200">
                  We are living for your experience
                </span>
              </h1>
            </div>

            <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar">
              {[
                { label: "HOME", path: "/" },
                { label: "BGM", id: 1 },
                { label: "ARR", id: 2 },
                { label: "Anirudh", id: 3 },
                { label: "Hip Hop", id: 4 },
              ].map((tag) => (
                <Link
                  key={tag.label}
                  to={tag.path || `/artist/${tag.id}`}
                  className="text-xs text-white bg-violet-900/80
                             px-3 py-1 rounded-full
                             border border-violet-700
                             hover:bg-violet-700
                             transition whitespace-nowrap
                             hover:scale-105 active:scale-95"
                >
                  #{tag.label}
                </Link>
              ))}
            </div>
          </div>

          
          <div className="flex items-center gap-3 sm:gap-6">

            <Link to="/login">
              <button
                className="bg-violet-900 hover:bg-green-700 text-white
                           px-3 sm:px-6 py-2 rounded-xl font-semibold
                           transition-all duration-300
                           hover:scale-105 active:scale-95"
              >
                Login
              </button>
            </Link>

            <div className="relative">
              <button
                onClick={() => setOpenMenu(!openMenu)}
                className="flex items-center gap-2 text-white font-semibold"
              >
                Menu
                <FaChevronDown
                  className={`text-sm transition-transform duration-300 ${
                    openMenu ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openMenu && (
                <div className="absolute right-0 mt-3 w-44 bg-violet-800
                                rounded-lg shadow-xl z-50">
                  {[
                    { name: "About", path: "/about" },
                    { name: "Contact", path: "/contact" },
                    { name: "Help", path: "/help" },
                    { name: "Privacy", path: "/privacy" },
                  ].map((item) => (
                    <Link key={item.path} to={item.path}>
                      <p className="px-4 py-2 text-white hover:bg-violet-600 cursor-pointer transition">
                        {item.name}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

        
        <div className="sm:hidden pb-3 flex justify-center">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {[
              { label: "HOME", path: "/" },
              { label: "BGM", id: 1 },
              { label: "ARR", id: 2 },
              { label: "Anirudh", id: 3 },
              { label: "Hip Hop", id: 4 },
            ].map((tag) => (
              <Link
                key={tag.label}
                to={tag.path || `/artist/${tag.id}`}
                className="text-xs text-white bg-violet-900/80
                           px-3 py-1 rounded-full
                           border border-violet-700
                           whitespace-nowrap"
              >
                #{tag.label}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </header>
  );
};

export default Header;
