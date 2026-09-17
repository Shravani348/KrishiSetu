// krishisetu-mobile/src/services/api.ts

// Point this to your laptop's local IP address and FastAPI port
const API_BASE = 'http://10.147.218.238:8000/api';

export const api = {
  askVoiceAssistant: async (query: string, language: string) => {
    try {
      const response = await fetch(`${API_BASE}/voice`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // Match the payload your FastAPI backend expects
        body: JSON.stringify({ text: query, language: language }),
      });
      
      const data = await response.json();
      
      // Wrap in a 'data' object to match the 'res.data.answer' format in the component
      return { data }; 
    } catch (error) {
      console.error("Voice API Error:", error);
      throw error;
    }
  }
};