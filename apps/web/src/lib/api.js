const API_URL = import.meta.env.VITE_API_URL || (window.location.origin.includes('localhost') ? 'http://localhost:5000' : window.location.origin.replace('3000', '5000'));
// If using ngrok, the origin is the ngrok URL. We cannot easily reach the backend over ngrok unless we also proxy it.
// Wait, the best way for ngrok is to make the frontend proxy the api calls so they go through the same ngrok tunnel!
const getApiUrl = () => {
  // S'il y a une URL API définie dans les variables d'environnement (Vercel), on l'utilise en priorité
  if (import.meta.env.VITE_API_URL) {
    // S'assurer qu'il n'y a pas de slash final pour éviter les doubles slash (ex: https://kelly-ai-api.vercel.app)
    return import.meta.env.VITE_API_URL.replace(/\/$/, '') + '/api';
  }
  // Mode dev ou ngrok : on utilise le proxy local relatif
  if (typeof window !== 'undefined' && !window.location.origin.includes('localhost')) {
    return '/api';
  }
  return 'http://localhost:5000/api';
};

const finalUrl = getApiUrl();

export const apiClient = {
  async post(endpoint, data) {
    // Si endpoint commence par / on l'enlève pour éviter /api//endpoint
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    try {
      const response = await fetch(`${finalUrl}${cleanEndpoint}`, {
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
