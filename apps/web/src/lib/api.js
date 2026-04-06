const API_URL = import.meta.env.VITE_API_URL || (window.location.origin.includes('localhost') ? 'http://localhost:5000' : window.location.origin.replace('3000', '5000'));
// If using ngrok, the origin is the ngrok URL. We cannot easily reach the backend over ngrok unless we also proxy it.
// Wait, the best way for ngrok is to make the frontend proxy the api calls so they go through the same ngrok tunnel!
const getApiUrl = () => {
  // If we are on an ngrok URL (or any non-localhost), ALWAYS use the '/api' relative path 
  // so that the Vite proxy forwards it, avoiding Mixed Content and CORS issues completely.
  if (typeof window !== 'undefined' && !window.location.origin.includes('localhost')) {
    return '/api';
  }
  return import.meta.env.VITE_API_URL || 'http://localhost:5000';
};

const finalUrl = getApiUrl();

export const apiClient = {
  async post(endpoint, data) {
    try {
      const response = await fetch(`${finalUrl}${endpoint}`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true' // Bypass ngrok free tier strict warning preventing API calls
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', {
          status: response.status,
          statusText: response.statusText,
          body: errorText,
        });
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      console.error('API Request Failed:', error);
      throw error;
    }
  },
};
