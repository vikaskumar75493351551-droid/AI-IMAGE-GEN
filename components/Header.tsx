
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center py-8 px-4">
      <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600 mb-2">
        AI Couple Image Generator
      </h1>
      <p className="text-lg text-gray-400 max-w-2xl mx-auto">
        Upload two portraits, choose a style, and watch AI create a brand new photo of you together.
      </p>
    </header>
  );
};

export default Header;
