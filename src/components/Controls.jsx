import React, { useState } from 'react';

const Controls = ({ 
  tone, 
  setTone, 
  style, 
  setStyle,
  language,
  setLanguage,
  onSend, 
  onSave, 
  loading, 
  response,
  darkMode 
}) => {
  const [toneDropdownOpen, setToneDropdownOpen] = useState(false);
  const [styleDropdownOpen, setStyleDropdownOpen] = useState(false);
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  
  // Top frequently used languages for quick access buttons
  const quickLanguages = ["English", "Spanish", "French", "Chinese"];
  
  const tones = ["Friendly", "Professional", "Casual", "Formal", "Enthusiastic"];
  const styles = ["Short", "Detailed", "Technical", "Simple", "Creative"];
  const languages = ["English", "Spanish", "French", "German", "Chinese", "Japanese", "Arabic", "Russian", "Hindi", "Portuguese"];

  // Helper for icon colors based on theme
  const iconColor = darkMode ? "#e2e8f0" : "#4b5563";
  
  return (
    <div className="space-y-6">
      {/* Language Section */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-medium">Language</label>
          <span className="text-xs text-gray-500 dark:text-gray-400">Quick select</span>
        </div>
        
        {/* Quick language selection buttons */}
        <div className="flex flex-wrap gap-2 mb-3">
          {quickLanguages.map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`flex items-center px-3 py-1.5 rounded-md text-sm border transition-all ${
                language === lang 
                ? (darkMode 
                   ? 'bg-blue-600 text-white border-blue-500' 
                   : 'bg-blue-100 text-blue-700 border-blue-200')
                : (darkMode 
                   ? 'bg-gray-700 text-gray-200 border-gray-600 hover:bg-gray-600' 
                   : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50')
              }`}
            >
              <span className="mr-1.5">{getLanguageFlag(lang)}</span>
              {lang}
            </button>
          ))}
          <button
            onClick={() => setLanguageDropdownOpen(true)}
            className={`flex items-center px-3 py-1.5 rounded-md text-sm border transition-all ${
              darkMode 
                ? 'bg-gray-700 text-gray-200 border-gray-600 hover:bg-gray-600' 
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
            }`}
          >
            <span className="mr-1.5">🌐</span>
            More
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-4 w-4 ml-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Language dropdown (existing) */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setLanguageDropdownOpen(!languageDropdownOpen)}
            className={`flex items-center justify-between w-full p-3 text-left rounded-lg border transition-all ${
              darkMode 
                ? `bg-gray-700 border-gray-600 text-white ${languageDropdownOpen ? 'ring-2 ring-blue-500' : 'hover:bg-gray-650'}`
                : `bg-white border-gray-300 ${languageDropdownOpen ? 'ring-2 ring-blue-300' : 'hover:bg-gray-50'}`
            }`}
            aria-expanded={languageDropdownOpen}
            aria-haspopup="listbox"
          >
            <div className="flex items-center">
              <span className="mr-2 text-base">{getLanguageFlag(language)}</span>
              <span>{language}</span>
            </div>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className={`h-5 w-5 transition-transform ${languageDropdownOpen ? 'transform rotate-180' : ''}`}
              fill="none" 
              viewBox="0 0 24 24" 
              stroke={iconColor}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {languageDropdownOpen && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setLanguageDropdownOpen(false)}
              ></div>
              <div 
                className={`absolute z-20 w-full mt-2 rounded-lg shadow-lg overflow-hidden ${
                  darkMode ? 'bg-gray-700 border border-gray-600' : 'bg-white border border-gray-200'
                }`}
              >
                <ul 
                  className="py-1 max-h-60 overflow-auto" 
                  role="listbox"
                  tabIndex={-1}
                >
                  {languages.map((lang) => (
                    <li 
                      key={lang} 
                      role="option"
                      aria-selected={language === lang}
                      className={`flex items-center px-3 py-2.5 cursor-pointer ${
                        language === lang 
                          ? (darkMode ? 'bg-gray-600' : 'bg-blue-50')
                          : (darkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-100')
                      } transition-colors`}
                      onClick={() => {
                        setLanguage(lang);
                        setLanguageDropdownOpen(false);
                      }}
                    >
                      <span className="mr-2 text-base">{getLanguageFlag(lang)}</span>
                      <span className={language === lang ? 'font-medium' : ''}>{lang}</span>
                      {language === lang && (
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          className="h-5 w-5 ml-auto" 
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke={iconColor}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tone Dropdown */}
        <div>
          <label className="block mb-2 text-sm font-medium">Tone</label>
          <div className="relative">
            <button
              type="button"
              onClick={() => setToneDropdownOpen(!toneDropdownOpen)}
              className={`flex items-center justify-between w-full p-3 text-left rounded-lg border transition-all ${
                darkMode 
                  ? `bg-gray-700 border-gray-600 text-white ${toneDropdownOpen ? 'ring-2 ring-blue-500' : 'hover:bg-gray-650'}`
                  : `bg-white border-gray-300 ${toneDropdownOpen ? 'ring-2 ring-blue-300' : 'hover:bg-gray-50'}`
              }`}
              aria-expanded={toneDropdownOpen}
              aria-haspopup="listbox"
            >
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full mr-2 ${getToneColor(tone)}`}></div>
                <span>{tone}</span>
              </div>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className={`h-5 w-5 transition-transform ${toneDropdownOpen ? 'transform rotate-180' : ''}`}
                fill="none" 
                viewBox="0 0 24 24" 
                stroke={iconColor}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {toneDropdownOpen && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setToneDropdownOpen(false)}
                ></div>
                <div 
                  className={`absolute z-20 w-full mt-2 rounded-lg shadow-lg overflow-hidden ${
                    darkMode ? 'bg-gray-700 border border-gray-600' : 'bg-white border border-gray-200'
                  }`}
                >
                  <ul 
                    className="py-1 max-h-60 overflow-auto" 
                    role="listbox"
                    tabIndex={-1}
                  >
                    {tones.map((t) => (
                      <li 
                        key={t} 
                        role="option"
                        aria-selected={tone === t}
                        className={`flex items-center px-3 py-2.5 cursor-pointer ${
                          tone === t 
                            ? (darkMode ? 'bg-gray-600' : 'bg-blue-50')
                            : (darkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-100')
                        } transition-colors`}
                        onClick={() => {
                          setTone(t);
                          setToneDropdownOpen(false);
                        }}
                      >
                        <div className={`w-3 h-3 rounded-full mr-2 ${getToneColor(t)}`}></div>
                        <span className={tone === t ? 'font-medium' : ''}>{t}</span>
                        {tone === t && (
                          <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            className="h-5 w-5 ml-auto" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke={iconColor}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
        
        {/* Style Dropdown */}
        <div>
          <label className="block mb-2 text-sm font-medium">Style</label>
          <div className="relative">
            <button
              type="button"
              onClick={() => setStyleDropdownOpen(!styleDropdownOpen)}
              className={`flex items-center justify-between w-full p-3 text-left rounded-lg border transition-all ${
                darkMode 
                  ? `bg-gray-700 border-gray-600 text-white ${styleDropdownOpen ? 'ring-2 ring-blue-500' : 'hover:bg-gray-650'}`
                  : `bg-white border-gray-300 ${styleDropdownOpen ? 'ring-2 ring-blue-300' : 'hover:bg-gray-50'}`
              }`}
              aria-expanded={styleDropdownOpen}
              aria-haspopup="listbox"
            >
              <div className="flex items-center">
                <div className={`w-3 h-3 ${getStyleShape(style)} mr-2 ${getStyleColor(style)}`}></div>
                <span>{style}</span>
              </div>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className={`h-5 w-5 transition-transform ${styleDropdownOpen ? 'transform rotate-180' : ''}`}
                fill="none" 
                viewBox="0 0 24 24" 
                stroke={iconColor}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {styleDropdownOpen && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setStyleDropdownOpen(false)}
                ></div>
                <div 
                  className={`absolute z-20 w-full mt-2 rounded-lg shadow-lg overflow-hidden ${
                    darkMode ? 'bg-gray-700 border border-gray-600' : 'bg-white border border-gray-200'
                  }`}
                >
                  <ul 
                    className="py-1 max-h-60 overflow-auto" 
                    role="listbox"
                    tabIndex={-1}
                  >
                    {styles.map((s) => (
                      <li 
                        key={s} 
                        role="option"
                        aria-selected={style === s}
                        className={`flex items-center px-3 py-2.5 cursor-pointer ${
                          style === s 
                            ? (darkMode ? 'bg-gray-600' : 'bg-blue-50')
                            : (darkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-100')
                        } transition-colors`}
                        onClick={() => {
                          setStyle(s);
                          setStyleDropdownOpen(false);
                        }}
                      >
                        <div className={`w-3 h-3 ${getStyleShape(s)} mr-2 ${getStyleColor(s)}`}></div>
                        <span className={style === s ? 'font-medium' : ''}>{s}</span>
                        {style === s && (
                          <svg 
                            xmlns="http://www.w3.org/2000/svg" 
                            className="h-5 w-5 ml-auto" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke={iconColor}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="flex space-x-3">
        <button
          onClick={onSend}
          disabled={loading}
          className={`flex-1 py-2.5 px-4 rounded-lg ${
            loading
              ? 'bg-gray-400 cursor-not-allowed'
              : darkMode 
                ? 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800' 
                : 'bg-blue-500 hover:bg-blue-600 active:bg-blue-700'
          } text-white font-medium transition-colors shadow-sm flex items-center justify-center`}
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sending...
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              Send
            </>
          )}
        </button>
        
        <button
          onClick={onSave}
          disabled={!response || loading}
          className={`flex-1 py-2.5 px-4 rounded-lg ${
            !response || loading
              ? 'bg-gray-400 cursor-not-allowed'
              : darkMode
                ? 'bg-green-600 hover:bg-green-700 active:bg-green-800' 
                : 'bg-green-500 hover:bg-green-600 active:bg-green-700'
          } text-white font-medium transition-colors shadow-sm flex items-center justify-center`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
          Save
        </button>
      </div>
    </div>
  );
};

// Helper functions for visual indicators
function getToneColor(tone) {
  switch(tone) {
    case 'Friendly': return 'bg-emerald-400';
    case 'Professional': return 'bg-blue-500';
    case 'Casual': return 'bg-amber-400';
    case 'Formal': return 'bg-indigo-600';
    case 'Enthusiastic': return 'bg-rose-500';
    default: return 'bg-gray-400';
  }
}

function getStyleColor(style) {
  switch(style) {
    case 'Short': return 'bg-teal-500';
    case 'Detailed': return 'bg-purple-500';
    case 'Technical': return 'bg-gray-600';
    case 'Simple': return 'bg-sky-400';
    case 'Creative': return 'bg-fuchsia-500';
    default: return 'bg-gray-400';
  }
}

function getStyleShape(style) {
  switch(style) {
    case 'Short': return 'rounded';
    case 'Detailed': return 'rounded-full';
    case 'Technical': return '';
    case 'Simple': return 'rounded-sm';
    case 'Creative': return 'rounded-full';
    default: return 'rounded';
  }
}

function getLanguageFlag(language) {
  switch(language) {
    case 'English': return '🇺🇸';
    case 'Spanish': return '🇪🇸';
    case 'French': return '🇫🇷';
    case 'German': return '🇩🇪';
    case 'Chinese': return '🇨🇳';
    case 'Japanese': return '🇯🇵';
    case 'Arabic': return '🇸🇦';
    case 'Russian': return '🇷🇺';
    case 'Hindi': return '🇮🇳';
    case 'Portuguese': return '🇵🇹';
    default: return '🌐';
  }
}

export default Controls;