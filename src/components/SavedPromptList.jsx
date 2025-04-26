import React from 'react';

const SavedPromptList = ({ savedPrompts, darkMode, onSelect }) => {
  if (savedPrompts.length === 0) {
    return (
      <div className="text-center p-4">
        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
          No saved prompts yet. Create and save your first prompt!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
      {savedPrompts.map((item) => (
        <div 
          key={item.id} 
          className={`p-3 rounded-md cursor-pointer ${
            darkMode 
              ? 'bg-gray-700 hover:bg-gray-600' 
              : 'bg-gray-50 hover:bg-gray-100'
          } transition-colors`}
          onClick={() => onSelect(item)}
        >
          <div className="font-medium truncate">{item.prompt}</div>
          <div className="flex text-xs mt-2">
            <span className={`px-2 py-1 rounded-full ${darkMode ? 'bg-gray-600' : 'bg-gray-200'} mr-2`}>
              {item.tone}
            </span>
            <span className={`px-2 py-1 rounded-full ${darkMode ? 'bg-gray-600' : 'bg-gray-200'}`}>
              {item.style}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SavedPromptList;