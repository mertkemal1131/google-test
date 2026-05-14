import { useState } from 'react';
import { getGeminiResponse } from '../services/gemini';

export function useGemini() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (prompt) => {
    if (!prompt.trim()) return;

    // 1. Kullanıcı mesajını ekle
    const userMsg = { role: 'user', text: prompt };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // 2. Servisi çağır (API anahtarın .env'den çekiliyor)
      const aiResponse = await getGeminiResponse(prompt);
      
      // 3. AI yanıtını ekle
      setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    } catch (error) {
      console.error("Gemini Hook Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return { messages, sendMessage, isLoading };
}