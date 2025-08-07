# Weather Web App

A responsive weather application that displays current weather conditions and 24-hour forecasts for any location using the Visual Crossing Weather API.

## Features

✅ **Core Requirements:**
- Enter a location to get weather data
- Display temperature, wind speed, rain likelihood, and general weather conditions
- Show previous and future 24-hour periods
- Refresh weather data functionality

✅ **Additional Features:**
- Current location detection using browser geolocation
- Responsive design for mobile and desktop
- Smooth animations and loading states
- Error handling for invalid locations or API issues
- Clean, modern UI with weather icons

## Setup Instructions

### 1. Get a Free API Key

1. Visit [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api)
2. Sign up for a free account
3. Get your API key from the dashboard

### 2. Configure the App

1. Open `script.js`
2. Replace `YOUR_API_KEY_HERE` with your actual API key:
   ```javascript
   this.API_KEY = 'your-actual-api-key-here';
   ```

### 3. Run the Application

Simply open `index.html` in your web browser. No server required!

## Demo Mode

For testing without an API key, you can enable demo mode:

1. Open `script.js`
2. Comment out the last line that creates `WeatherApp`
3. Uncomment the line that creates `DemoWeatherApp`

## Usage

1. **Search by Location**: Enter a city name or address in the search box
2. **Current Location**: Click the location button to use your current position
3. **View Weather**: See current conditions and 24-hour forecast
4. **Refresh**: Click the refresh button to update weather data

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with flexbox/grid, animations, and responsive design
- **JavaScript**: ES6+ features, async/await, geolocation API
- **Font Awesome**: Weather and UI icons
- **Visual Crossing Weather API**: Reliable weather data

## Browser Support

- Chrome/Edge/Safari (latest 2 versions)
- Firefox (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## API Information

This app uses the Visual Crossing Weather API which provides:
- Current weather conditions
- Hourly forecasts
- Global coverage
- Free tier available (1000 requests/day)

## File Structure

```
weather-app/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Responsive Design

The app is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## Error Handling

The app handles various error scenarios:
- Invalid locations
- Network connectivity issues
- Geolocation permission denied
- API rate limits
- Missing API key

## Future Enhancements

Potential improvements for the app:
- 7-day weather forecast
- Weather maps integration
- Favorite locations
- Weather alerts
- Dark/light theme toggle
- Offline functionality with cached data

## License

This project is open source and available under the MIT License.
