import axios from 'axios';

console.log("API Key present:", !!import.meta.env.VITE_GROK_API_KEY);

const RAPID_API_KEY = import.meta.env.VITE_GROK_API_KEY;

const api = axios.create({
  baseURL: 'https://grok-3-0-ai.p.rapidapi.com',
  headers: {
    'Content-Type': 'application/json',
    'X-RapidAPI-Key': RAPID_API_KEY,
    'X-RapidAPI-Host': 'grok-3-0-ai.p.rapidapi.com'
  }
});

const fetchWithRetry = async (url, options, maxRetries = 3) => {
  let retries = 0;
  
  while (true) {
    try {
      const response = await fetch(url, options);
      
      if (response.status === 429 && retries < maxRetries) {
        const retryAfter = parseInt(response.headers.get('Retry-After') || '1', 10);
        const backoffTime = retryAfter * 1000 || Math.pow(2, retries) * 1000;
        
        console.log(`Rate limited. Retrying in ${backoffTime/1000} seconds...`);
        await sleep(backoffTime);
        retries++;
        continue;
      }
      
      return response;
    } catch (error) {
      if (retries >= maxRetries) throw error;
      retries++;
      await new Promise(r => setTimeout(r, Math.pow(2, retries) * 1000));
    }
  }
};

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export const sendPrompt = async (prompt, tone, style, language = 'English') => {
  try {
    console.log("Using API key:", RAPID_API_KEY ? RAPID_API_KEY.substring(0, 5) + "..." : "missing");
    console.log("Using API key:", RAPID_API_KEY ? RAPID_API_KEY.substring(0, 5) + "..." : "missing");
    console.log("Sending prompt to API with tone:", tone, "style:", style, "and language:", language);
    
    if (!RAPID_API_KEY) {
      console.error("API key is missing. Make sure VITE_GROK_API_KEY is set in your .env file");
      throw new Error("API key is missing");
    }
        const formattedPrompt = `Respond in ${language} language with a ${tone} tone and provide a ${style} response to the following: ${prompt}`;
    
    try {
      const response = await fetchWithRetry('https://grok-3-0-ai.p.rapidapi.com/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-RapidAPI-Key': RAPID_API_KEY,
          'X-RapidAPI-Host': 'grok-3-0-ai.p.rapidapi.com'
        },
        body: JSON.stringify({
          model: "grok-3",
          messages: [
            {
              role: "user",
              content: formattedPrompt
            }
          ]
        })
      }, 5); 
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API response error (${response.status}): ${errorText}`);
      }
      
      const responseData = await response.json();
      console.log("Fetch API Response:", responseData);
      
      if (!responseData.choices || !responseData.choices.length) {
        throw new Error("Invalid API response structure");
      }
      
      const content = responseData.choices[0]?.message?.content || 
                     responseData.choices[0]?.text ||
                     responseData.choices[0]?.content;
                     
      if (!content) {
        throw new Error("Could not extract response content");
      }
      
      return content;
    } catch (error) {
      console.error("Error during fetchWithRetry:", error);
      throw error;
    }
  } catch (error) {
    console.error('Error sending prompt:', error);
    console.error("Is this a CORS error?", error.message.includes('CORS'));
    throw error;
  }
};

export async function savePrompt(promptText, tone, style, language, responseText) {
  try {
    console.log("Saving prompt:", {promptText, tone, style, language, responseText});
    
    const newPrompt = { 
      id: Date.now().toString(),
      prompt: promptText,
      response: responseText,
      tone,
      style,
      language,
      createdAt: new Date().toISOString()
    };
    
    const savedPrompts = JSON.parse(localStorage.getItem('savedPrompts') || '[]');
    savedPrompts.unshift(newPrompt);
    localStorage.setItem('savedPrompts', JSON.stringify(savedPrompts));
    
    return newPrompt;
  } catch (error) {
    console.error('Error saving prompt:', error);
    throw error;
  }
}

export async function fetchSavedPrompts() {
  try {
    const savedPrompts = JSON.parse(localStorage.getItem('savedPrompts') || '[]');
    console.log("Fetched saved prompts:", savedPrompts);
    return savedPrompts;
  } catch (error) {
    console.error('Error fetching saved prompts:', error);
    return [];
  }
}

export const testGrokApi = async () => {
  try {
    const response = await fetch('https://grok-3-0-ai.p.rapidapi.com/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Key': RAPID_API_KEY,
        'X-RapidAPI-Host': 'grok-3-0-ai.p.rapidapi.com'
      },
      body: JSON.stringify({
        model: "grok-3",
        messages: [
          {
            role: "user",
            content: "Hello, how are you?"
          }
        ]
      })
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API error (${response.status}): ${errorText}`);
    }
    
    const data = await response.json();
    console.log("Test API success:", data);
    return data;
  } catch (error) {
    console.error("Test API failed:", error);
    throw error;
  }
};

export default api;