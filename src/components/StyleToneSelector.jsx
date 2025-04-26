import React from 'react';

const StyleToneSelector = ({ tone, setTone, style, setStyle, language, setLanguage, darkMode }) => {
  const toneOptions = ['Friendly', 'Professional', 'Enthusiastic', 'Casual', 'Formal'];
  const styleOptions = ['Short', 'Detailed', 'Creative', 'Technical'];
  const languageOptions = ['English', 'Hindi', 'Spanish', 'French', 'German'];

  return (
    <div className="flex flex-wrap gap-2">
      {/* Tone selector */}
      <div className="flex-1 min-w-[120px]">
        <label className={`block text-xs font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Tone
        </label>
        <select 
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className={`w-full p-2 rounded-md text-sm ${
            darkMode 
              ? 'bg-gray-700 text-white border border-gray-600' 
              : 'bg-white border border-gray-300'
          }`}
        >
          {toneOptions.map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>
      
      {/* Style selector */}
      <div className="flex-1 min-w-[120px]">
        <label className={`block text-xs font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Style
        </label>
        <select 
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          className={`w-full p-2 rounded-md text-sm ${
            darkMode 
              ? 'bg-gray-700 text-white border border-gray-600' 
              : 'bg-white border border-gray-300'
          }`}
        >
          {styleOptions.map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>
      
      {/* Language selector */}
      <div className="flex-1 min-w-[120px]">
        <label className={`block text-xs font-medium mb-1 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Language
        </label>
        <select 
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className={`w-full p-2 rounded-md text-sm ${
            darkMode 
              ? 'bg-gray-700 text-white border border-gray-600' 
              : 'bg-white border border-gray-300'
          }`}
        >
          {languageOptions.map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default StyleToneSelector;