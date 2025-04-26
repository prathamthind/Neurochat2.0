import { useState } from 'react';
import { sendPrompt, savePrompt, fetchSavedPrompts } from '../api';

export function usePrompt() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState('');
  const [savedPrompts, setSavedPrompts] = useState([]);
  
  const sendPromptRequest = async (prompt, tone, style) => {
    setLoading(true);
    setError(null);
    try {
      const responseText = await sendPrompt(prompt, tone, style);
      setResponse(responseText);
      return responseText;
    } catch (err) {
      const errorMessage = 'Failed to get response';
      setError(errorMessage);
      return errorMessage;
    } finally {
      setLoading(false);
    }
  };
  
  const savePromptRequest = async (prompt, tone, style) => {
    if (!prompt.trim() || !response.trim()) return;
    
    try {
      const { error } = await savePrompt(prompt, tone, style, response);
      if (!error) {
        await loadSavedPrompts();
        return true;
      }
      return false;
    } catch (err) {
      setError('Failed to save prompt');
      return false;
    }
  };
  
  const loadSavedPrompts = async () => {
    try {
      const data = await fetchSavedPrompts();
      setSavedPrompts(data);
      return data;
    } catch (err) {
      setError('Failed to load saved prompts');
      return [];
    }
  };
  
  return {
    loading,
    error,
    response,
    setResponse,
    savedPrompts,
    sendPromptRequest,
    savePromptRequest,
    loadSavedPrompts
  };
}