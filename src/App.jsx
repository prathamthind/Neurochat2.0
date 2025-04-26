import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatMessage from './components/ChatMessage';
import StyleToneSelector from './components/StyleToneSelector';
import { sendPrompt, savePrompt, fetchSavedPrompts } from './api/api';

function App() {
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState('Friendly');
  const [style, setStyle] = useState('Short');
  const [language, setLanguage] = useState('English');
  const [messages, setMessages] = useState([]);
  const [savedPrompts, setSavedPrompts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      if (chatContainerRef.current) {
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
      }
    }, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Test the API
  const testApi = async () => {
    try {
      setLoading(true);
      const response = await sendPrompt(
        "There are ten birds in a tree. A hunter shoots one. How many are left in the tree?",
        tone,
        style,
        language
      );
      

      const userMessage = {
        id: Date.now(),
        content: "There are ten birds in a tree. A hunter shoots one. How many are left in the tree?",
        isUser: true,
        timestamp: new Date().toISOString()
      };
      
      const aiMessage = {
        id: Date.now() + 1,
        content: response,
        isUser: false,
        timestamp: new Date().toISOString(),
        tone,
        style,
        language
      };
      
      setMessages([userMessage, aiMessage]);
      
    } catch (error) {
      console.error("API Test Error:", error);
      alert("Error testing API: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!prompt.trim()) return;
    
    const userMessage = {
      id: Date.now(),
      content: prompt,
      isUser: true,
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setLoading(true);
    const currentPrompt = prompt;
    setPrompt('');
    
    try {
      const responseText = await sendPrompt(currentPrompt, tone, style, language);
      
      const aiMessage = {
        id: Date.now() + 1,
        content: responseText,
        isUser: false,
        timestamp: new Date().toISOString(),
        tone,
        style,
        language
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      const isRateLimit = err.message.includes('Rate limit');
      
      const errorMessage = {
        id: Date.now() + 1,
        content: isRateLimit 
          ? `⚠️ ${err.message}` 
          : 'Sorry, I encountered an error processing your request. ' + err.message,
        isUser: false,
        timestamp: new Date().toISOString(),
        isError: true,
        isRateLimit: isRateLimit
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    const userMessages = messages.filter(m => m.isUser);
    const aiMessages = messages.filter(m => !m.isUser && !m.isError);
    
    if (userMessages.length === 0 || aiMessages.length === 0) return;
    
    const lastUserMessage = userMessages[userMessages.length - 1];
    const lastAiMessage = aiMessages[aiMessages.length - 1];
    
    const { error } = await savePrompt(
      lastUserMessage.content, 
      lastAiMessage.tone || tone, 
      lastAiMessage.style || style,
      lastAiMessage.language || language,
      lastAiMessage.content
    );
    
    if (!error) {
      loadSavedPrompts();
    }
  };

  const loadSavedPrompts = async () => {
    try {
      const data = await fetchSavedPrompts();
      setSavedPrompts(data);
    } catch (error) {
      console.error("Error loading saved prompts:", error);
    }
  };

  useEffect(() => {
    loadSavedPrompts();
  }, []);

  return (
    <div className={`h-[100dvh] flex flex-col ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50'} transition-colors duration-300 overflow-hidden`}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar for saved prompts */}
        <aside 
          className={`w-full md:w-80 lg:w-96 border-r ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} transition-all duration-300 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } fixed md:relative z-30 md:translate-x-0 h-[100dvh]`}
        >
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold">Saved Prompts</h2>
            <button 
              onClick={() => setSidebarOpen(false)}
              className="md:hidden p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          
          <div className="p-4 overflow-y-auto" style={{ height: "calc(100% - 65px)" }}>
            <div className="space-y-2">
              {savedPrompts.map(item => (
                <div 
                  key={item.id}
                  className={`p-3 text-sm rounded-lg cursor-pointer transition-colors ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                  onClick={() => {
                    setMessages(prev => [
                      ...prev,
                      {
                        id: Date.now(),
                        content: item.prompt,
                        isUser: true,
                        timestamp: new Date().toISOString()
                      },
                      {
                        id: Date.now() + 1,
                        content: item.response,
                        isUser: false,
                        timestamp: new Date().toISOString(),
                        tone: item.tone,
                        style: item.style,
                        language: item.language
                      }
                    ]);
                    if (window.innerWidth < 768) {
                      setSidebarOpen(false);
                    }
                  }}
                >
                  <div className="font-medium truncate mb-1">{item.prompt}</div>
                  <div className="flex text-xs space-x-1">
                    <span className={`px-1.5 py-0.5 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      {item.tone}
                    </span>
                    <span className={`px-1.5 py-0.5 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                      {item.style}
                    </span>
                    {item.language && (
                      <span className={`px-1.5 py-0.5 rounded-full ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                        {item.language}
                      </span>
                    )}
                  </div>
                </div>
              ))}
              
              {savedPrompts.length === 0 && (
                <div className="text-center p-4 h-40 flex flex-col items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    No saved prompts yet
                  </p>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                    Save your conversations using the save button
                  </p>
                </div>
              )}
            </div>
          </div>
        </aside>
        
        <main className="flex-1 flex flex-col w-full overflow-hidden">
          {/* Mobile header with better spacing */}
          <div className="md:hidden p-3 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
            <span className="font-medium">NeuroChat</span>
            <button 
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700"
              aria-label="Open sidebar"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
          
          <div className="flex-1 flex flex-col p-2 sm:p-3 md:p-4 overflow-hidden">
            <div 
              className={`flex-1 mb-2 sm:mb-3 md:mb-4 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-md overflow-hidden flex flex-col`}
            >
              <div
                ref={chatContainerRef}
                className="h-full p-2 sm:p-3 md:p-4 overflow-y-auto"
                style={{ height: "calc(100% - 10px)" }}
              >
                {messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <div className="text-5xl sm:text-6xl mb-3 sm:mb-4">💬</div>
                    <h3 className="text-base sm:text-lg font-semibold">Start a conversation</h3>
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-md px-4">
                      Use the dropdown controls below to set the tone, style, and language of the AI's responses
                    </p>
                    <button
                      onClick={testApi}
                      className="mt-4 px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
                    >
                      Test API
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 sm:space-y-4 pb-2">
                    {messages.map(message => (
                      <ChatMessage 
                        key={message.id} 
                        message={message} 
                        darkMode={darkMode} 
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
            
            <div className={`p-2 sm:p-3 md:p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-md mb-2 sm:mb-3 md:mb-4`}>
              <StyleToneSelector 
                tone={tone}
                setTone={setTone} 
                style={style}
                setStyle={setStyle}
                language={language}
                setLanguage={setLanguage}
                darkMode={darkMode}
              />
            </div>
            
            <div className={`p-2 sm:p-3 md:p-4 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-md`}>
              <div className="flex gap-2 sm:gap-3">
                <div className="flex-1 relative">
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey && !loading) {
                        e.preventDefault();
                        handleSend();
                      }
                    }}
                    placeholder="Type your message here..."
                    className={`w-full p-2 sm:p-3 md:p-4 pl-3 md:pl-4 pr-10 sm:pr-12 rounded-lg resize-none min-h-[50px] sm:min-h-[60px] ${
                      darkMode 
                        ? 'bg-gray-700 text-white border border-gray-600' 
                        : 'bg-white border border-gray-300'
                    } focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent`}
                  />
                  <div className="absolute right-3 bottom-2 sm:bottom-3 text-gray-400 text-[10px] sm:text-xs">
                    {loading ? 'Processing...' : 'Press Enter to send'}
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <button
                    onClick={handleSend}
                    disabled={loading || !prompt.trim()}
                    className={`p-2 sm:p-3 rounded-lg text-white ${
                      loading || !prompt.trim() 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-black hover:bg-gray-800'
                    } transition-colors`}
                    title="Send message"
                    aria-label="Send message"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                  
                  <button
                    onClick={handleSave}
                    disabled={messages.length < 2 || loading}
                    className={`p-2 sm:p-3 rounded-lg text-white ${
                      messages.length < 2 || loading
                        ? 'bg-gray-400 cursor-not-allowed'
                        : 'bg-black hover:bg-gray-800'
                    } transition-colors`}
                    title="Save conversation"
                    aria-label="Save conversation"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      
      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;