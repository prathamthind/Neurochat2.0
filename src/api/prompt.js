import { supabase } from '../supabaseClient';

const SUPABASE_API_URL = `${supabase.supabaseUrl}/functions/v1/chat`;

export const sendPrompt = async (prompt, tone, style) => {
  const finalPrompt = `Respond in a ${tone} tone and a ${style} style: ${prompt}`;
  
  const res = await fetch(SUPABASE_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: finalPrompt })
  });
  
  const data = await res.json();
  return data.response;
};

export const savePrompt = async (prompt, tone, style, response) => {
  return await supabase.from('prompts').insert([
    { prompt, tone, style, response }
  ]);
};

export const fetchSavedPrompts = async () => {
  const { data, error } = await supabase
    .from('prompts')
    .select('*')
    .order('created_at', { ascending: false });
    
  if (error) throw error;
  return data;
};