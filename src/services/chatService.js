import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

export async function createChatbotReply(message, weather, forecast) {
  try {
    // If no API key, fall back to basic responses
    if (!import.meta.env.VITE_GEMINI_API_KEY) {
      return "Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env file.";
    }

    // Prepare weather context for Gemini
    let weatherContext = "";
    if (weather) {
      const temp = Math.round(weather.main.temp);
      const feelsLike = Math.round(weather.main.feels_like);
      const humidity = weather.main.humidity;
      const wind = Math.round(weather.wind.speed);
      const city = weather.name;
      const condition = weather.weather[0].description;

      weatherContext = `
Current weather in ${city}:
- Temperature: ${temp}°C (feels like ${feelsLike}°C)
- Condition: ${condition}
- Humidity: ${humidity}%
- Wind speed: ${wind} m/s
      `.trim();

      if (forecast && forecast.daily?.length > 1) {
        const tomorrow = forecast.daily[1];
        const min = Math.round(tomorrow.temp.min);
        const max = Math.round(tomorrow.temp.max);
        const desc = tomorrow.weather[0].description;

        weatherContext += `

Tomorrow's forecast:
- ${desc}
- High: ${max}°C, Low: ${min}°C
        `.trim();
      }
    } else {
      weatherContext = "No weather data available yet. Please search for a city first.";
    }

    // Create prompt for Gemini
    const prompt = `
You are a helpful weather assistant chatbot. Use the following weather information to answer the user's question naturally and conversationally.

${weatherContext}

User question: ${message}

Please provide a helpful, friendly response about the weather. Keep it concise but informative.
    `.trim();

    // Generate response using Gemini
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return text.trim();

  } catch (error) {
    console.error('Gemini API error:', error);

    // Fallback to basic rule-based responses if Gemini fails
    return fallbackChatbotReply(message, weather, forecast);
  }
}

// Fallback function for when Gemini is unavailable
function fallbackChatbotReply(message, weather, forecast) {
  const normalized = message.trim().toLowerCase();

  if (!weather) {
    return "I need a city search first. Try entering a city above so I can answer about the current weather and forecast.";
  }

  const condition = weather.weather[0].main.toLowerCase();
  const temp = Math.round(weather.main.temp);
  const feelsLike = Math.round(weather.main.feels_like);
  const humidity = weather.main.humidity;
  const wind = Math.round(weather.wind.speed);
  const city = weather.name;

  if (normalized.includes("forecast") || normalized.includes("tomorrow") || normalized.includes("next")) {
    if (!forecast || !forecast.daily?.length) {
      return "I don't have forecast details yet. Try searching again or wait a moment for the forecast to load.";
    }

    const tomorrow = forecast.daily[1];
    const min = Math.round(tomorrow.temp.min);
    const max = Math.round(tomorrow.temp.max);
    const desc = tomorrow.weather[0].description;

    return `Tomorrow in ${city} will be ${desc} with a low around ${min}°C and a high near ${max}°C.`;
  }

  if (normalized.includes("rain") || normalized.includes("drizzle") || normalized.includes("shower")) {
    const willRain = condition === "rain" || condition === "drizzle" || condition === "thunderstorm";
    return willRain
      ? `Yes, it looks like ${weather.weather[0].description} in ${city} right now. Keep an umbrella handy.`
      : `No rain expected at the moment in ${city}. The sky is ${weather.weather[0].description}.`;
  }

  if (normalized.includes("temperature") || normalized.includes("temp")) {
    return `The current temperature in ${city} is ${temp}°C, but it feels like ${feelsLike}°C.`;
  }

  if (normalized.includes("humidity")) {
    return `The humidity in ${city} is ${humidity}%. That's the current moisture level in the air.`;
  }

  if (normalized.includes("wind")) {
    return `Wind speed in ${city} is about ${wind} m/s right now.`;
  }

  if (normalized.includes("weather") || normalized.includes("condition") || normalized.includes("sky")) {
    return `Right now in ${city}, it's ${weather.weather[0].description} with ${temp}°C.`;
  }

  if (normalized.includes("help") || normalized.includes("what can you do")) {
    return "Ask me about the current weather, temperature, humidity, wind, rain chances, or the forecast for tomorrow.";
  }

  return `I can help with weather details for ${city}. Try asking about the temperature, rain, humidity, wind, or forecast.`;
}

