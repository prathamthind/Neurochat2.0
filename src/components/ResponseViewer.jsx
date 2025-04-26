import React from 'react';

const ResponseViewer = ({ response, darkMode }) => {
  return (
    <div 
      className={`w-full p-3 rounded-md border ${
        darkMode 
          ? 'bg-gray-700 border-gray-600 text-white' 
          : 'bg-gray-50 border-gray-200'
      } min-h-[120px] whitespace-pre-wrap`}
    >
      {response}
    </div>
  );
};

export default ResponseViewer;