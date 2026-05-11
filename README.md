# Weather Application

A modern weather app built with React, Vite, and powered by OpenWeather API and Gemini AI chatbot.

## Features

- 🌤️ Real-time weather data
- 📅 7-day weather forecast
- 🤖 AI-powered chatbot using Google Gemini
- 🌙 Dark mode support
- 📱 Responsive design with glassmorphism UI

## Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weather-application
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory and add your API keys:

```env
# Get from https://openweathermap.org/api
VITE_WEATHER_API_KEY=your_openweather_api_key

# Get from https://makersuite.google.com/app/apikey
VITE_GEMINI_API_KEY=your_gemini_api_key
```

### API Keys Setup

#### OpenWeather API
1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Add it to `.env` as `VITE_WEATHER_API_KEY`

#### Gemini API
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Add it to `.env` as `VITE_GEMINI_API_KEY`

### Running the App

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Technologies Used

- **Frontend**: React 19, Vite
- **Styling**: CSS with glassmorphism effects
- **APIs**: OpenWeather API, Google Gemini AI
- **Animations**: Framer Motion

## Project Structure

```
src/
├── components/
│   ├── Chatbot.jsx          # Gemini-powered chatbot
│   ├── WeatherCard.jsx      # Main weather display
│   ├── HourlyForecast.jsx   # Hourly weather forecast
│   ├── DailyForecast.jsx    # Daily weather forecast
│   └── ...
├── services/
│   ├── weatherService.js    # OpenWeather API calls
│   └── chatService.js       # Gemini AI integration
├── hooks/
│   └── useWeather.js        # Weather data management
└── styles/
    └── App.css              # Main styling
```

## Features

### Weather Data
- Current temperature, humidity, wind speed
- Weather conditions and descriptions
- Hourly and daily forecasts

### AI Chatbot
- Powered by Google Gemini 1.5 Flash
- Context-aware weather conversations
- Natural language responses
- Fallback to rule-based responses if API unavailable

### UI/UX
- Glassmorphism design
- Dynamic weather-based backgrounds
- Dark mode toggle
- Responsive layout

## Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

# Weather_Application_New
# Weather_Application_New
# Weather_Application_New
