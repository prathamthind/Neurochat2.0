import React from 'react';

const Footer = ({ darkMode }) => {
  return (
    <footer className={`h-14 px-4 flex items-center justify-between text-sm ${
      darkMode ? 'bg-gray-800 border-t border-gray-700' : 'bg-white border-t border-gray-200'
    }`}>
      <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
        &copy; {new Date().getFullYear()} NeuroChat
      </p>
      
      <div className="flex gap-4">
        <a href="#" className={`hover:underline ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'}`}>
          About
        </a>
        <a href="#" className={`hover:underline ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'}`}>
          Privacy
        </a>
        <a href="#" className={`hover:underline ${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'}`}>
          Terms
        </a>
      </div>
    </footer>
  );
};

export default Footer;