import React from 'react';

const PromptEditor = ({ prompt, setPrompt, darkMode }) => {
  return (
    <div className="w-full">
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className={`w-full h-40 p-3 rounded-md border ${
          darkMode 
            ? 'bg-gray-700 border-gray-600 text-white' 
            : 'bg-white border-gray-300'
        } focus:outline-none focus:ring-2 focus:ring-blue-500`}
        placeholder="Enter your prompt here..."
      />
    </div>
  );
};

export default PromptEditor;