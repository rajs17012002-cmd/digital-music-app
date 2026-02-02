import React from "react";
import Header from "./Header";


const ComingSoon = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900 ">
      <Header />
    <div className="h-screen bg-gray-900 flex justify-center items-center">
      <h1 className="text-6xl font-bold text-transparent bg-clip-text 
                     bg-linear-to-r from-violet-400 to-pink-500 
                     animate-pulse tracking-widest">
        Coming Soon...
      </h1>
    </div>
    
    </div>
  );
};

export default ComingSoon;
