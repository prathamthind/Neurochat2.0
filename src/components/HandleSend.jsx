import { sendPrompt } from '../api/api';

const handleSend = async () => {
  try {
    setLoading(true);
    const response = await sendPrompt(prompt, tone, style, language);
    setResponse(response);
  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
};