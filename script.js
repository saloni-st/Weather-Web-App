// Weather App JavaScript

class WeatherApp {
    constructor() {
        // Visual Crossing Weather API key - You'll need to get your own free API key
        // Sign up at: https://www.visualcrossing.com/weather-api
        this.API_KEY = 'FDAQY3VMYDQWF5U6KGNS5PQTK'; // Replace with your actual API key
        this.API_BASE_URL = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';
        
        this.currentLocation = null;
        this.initializeElements();
        this.bindEvents();
        this.updateDateTime();
        
        // Check if user wants to use current location on load
        this.checkForCurrentLocation();
    }

    initializeElements() {
        // Input elements
        this.locationInput = document.getElementById('locationInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.currentLocationBtn = document.getElementById('currentLocationBtn');
        this.refreshBtn = document.getElementById('refreshBtn');

        // Display elements
        this.loading = document.getElementById('loading');
        this.errorMessage = document.getElementById('errorMessage');
        this.errorText = document.getElementById('errorText');
        this.weatherContent = document.getElementById('weatherContent');

        // Weather info elements
        this.locationName = document.getElementById('locationName');
        this.currentDateTime = document.getElementById('currentDateTime');
        this.currentTemp = document.getElementById('currentTemp');
        this.feelsLike = document.getElementById('feelsLike');
        this.weatherIcon = document.getElementById('weatherIcon');
        this.weatherDescription = document.getElementById('weatherDescription');
        this.windSpeed = document.getElementById('windSpeed');
        this.visibility = document.getElementById('visibility');
        this.humidity = document.getElementById('humidity');
        this.rainChance = document.getElementById('rainChance');
        this.hourlyForecast = document.getElementById('hourlyForecast');
    }

    bindEvents() {
        this.searchBtn.addEventListener('click', () => this.handleSearch());
        this.currentLocationBtn.addEventListener('click', () => this.getCurrentLocation());
        this.refreshBtn.addEventListener('click', () => this.refreshWeather());
        
        this.locationInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });

        // Update time every minute
        setInterval(() => this.updateDateTime(), 60000);
    }

    checkForCurrentLocation() {
        // Try to get user's current location on first load
        if (navigator.geolocation) {
            this.getCurrentLocation();
        }
    }

    updateDateTime() {
        const now = new Date();
        const options = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        this.currentDateTime.textContent = now.toLocaleDateString('en-US', options);
    }

    showLoading() {
        this.loading.style.display = 'block';
        this.errorMessage.style.display = 'none';
        this.weatherContent.style.display = 'none';
    }

    hideLoading() {
        this.loading.style.display = 'none';
    }

    showError(message) {
        this.hideLoading();
        this.errorText.textContent = message;
        this.errorMessage.style.display = 'block';
        this.weatherContent.style.display = 'none';
    }

    showWeatherContent() {
        this.hideLoading();
        this.errorMessage.style.display = 'none';
        this.weatherContent.style.display = 'block';
    }

    handleSearch() {
        const location = this.locationInput.value.trim();
        if (!location) {
            this.showError('Please enter a location');
            return;
        }
        this.getWeatherData(location);
    }

    getCurrentLocation() {
        if (!navigator.geolocation) {
            this.showError('Geolocation is not supported by this browser');
            return;
        }

        this.showLoading();
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                
                // Try to get a readable location name first using reverse geocoding
                try {
                    const locationName = await this.getLocationName(latitude, longitude);
                    if (locationName) {
                        // Store the human-readable name for later use
                        this.userLocationName = locationName;
                    }
                } catch (error) {
                    console.log('Reverse geocoding failed, using coordinates:', error);
                }
                
                // Always use coordinates for the weather API call
                this.getWeatherData(`${latitude},${longitude}`);
            },
            (error) => {
                let errorMessage = 'Unable to get your location';
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = 'Location access denied by user';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = 'Location information unavailable';
                        break;
                    case error.TIMEOUT:
                        errorMessage = 'Location request timed out';
                        break;
                }
                this.showError(errorMessage);
            }
        );
    }

    refreshWeather() {
        if (!this.currentLocation) {
            this.showError('No location data to refresh');
            return;
        }

        this.refreshBtn.classList.add('loading');
        this.getWeatherData(this.currentLocation);
    }

    formatLocationName(resolvedAddress) {
        if (!resolvedAddress) return 'Unknown Location';
        
        // If it's just coordinates, try to extract a meaningful name
        if (resolvedAddress.includes(',') && !resolvedAddress.includes(' ')) {
            // This looks like raw coordinates
            return 'Current Location';
        }
        
        // Remove extra details and format nicely
        let formatted = resolvedAddress;
        
        // Remove postal codes and extra country info
        formatted = formatted.replace(/,\s*\d{5,}/g, ''); // Remove postal codes
        formatted = formatted.replace(/,\s*United States$/gi, ', USA');
        formatted = formatted.replace(/,\s*United Kingdom$/gi, ', UK');
        
        // Limit to city, state/region, country format
        const parts = formatted.split(',').map(part => part.trim());
        if (parts.length > 3) {
            // Keep only the most relevant parts (usually city, state, country)
            formatted = [parts[0], parts[parts.length - 2], parts[parts.length - 1]].join(', ');
        }
        
        return formatted;
    }

    async getLocationName(latitude, longitude) {
        try {
            // Use a free reverse geocoding service
            const response = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`);
            if (response.ok) {
                const data = await response.json();
                const city = data.city || data.locality;
                const region = data.principalSubdivision;
                const country = data.countryName;
                
                if (city && region && country) {
                    return `${city}, ${region}, ${country}`;
                } else if (city && country) {
                    return `${city}, ${country}`;
                }
            }
        } catch (error) {
            console.log('Reverse geocoding failed:', error);
        }
        return null;
    }

    async getWeatherData(location) {
        // Check if API key is set
        if (this.API_KEY === 'YOUR_API_KEY_HERE') {
            this.showError('Please set your Visual Crossing Weather API key in the JavaScript file. Get a free key at https://www.visualcrossing.com/weather-api');
            return;
        }

        this.showLoading();
        this.currentLocation = location;

        try {
            // Get current weather and 24-hour forecast
            const url = `${this.API_BASE_URL}/${encodeURIComponent(location)}/next24hours?unitGroup=metric&key=${this.API_KEY}&contentType=json`;
            
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`Weather data not found for "${location}"`);
            }

            const data = await response.json();
            this.displayWeatherData(data);
            
        } catch (error) {
            console.error('Error fetching weather data:', error);
            this.showError(error.message || 'Failed to fetch weather data. Please try again.');
        } finally {
            this.refreshBtn.classList.remove('loading');
        }
    }

    displayWeatherData(data) {
        const currentConditions = data.currentConditions;
        const location = this.formatLocationName(data.resolvedAddress);

        // Update location name
        this.locationName.textContent = location;

        // Update current weather
        this.currentTemp.textContent = Math.round(currentConditions.temp);
        this.feelsLike.textContent = Math.round(currentConditions.feelslike);
        this.weatherDescription.textContent = currentConditions.conditions;
        
        // Update weather details
        this.windSpeed.textContent = `${Math.round(currentConditions.windspeed)} km/h`;
        this.visibility.textContent = `${currentConditions.visibility} km`;
        this.humidity.textContent = `${Math.round(currentConditions.humidity)}%`;
        this.rainChance.textContent = `${Math.round(currentConditions.precipprob || 0)}%`;

        // Update weather icon
        this.updateWeatherIcon(currentConditions.icon);

        // Update hourly forecast
        this.displayHourlyForecast(data.days[0].hours, data.days[1]?.hours || []);

        this.showWeatherContent();
    }

    updateWeatherIcon(iconCode) {
        const iconMap = {
            'clear-day': 'fas fa-sun',
            'clear-night': 'fas fa-moon',
            'partly-cloudy-day': 'fas fa-cloud-sun',
            'partly-cloudy-night': 'fas fa-cloud-moon',
            'cloudy': 'fas fa-cloud',
            'rain': 'fas fa-cloud-rain',
            'showers-day': 'fas fa-cloud-sun-rain',
            'showers-night': 'fas fa-cloud-moon-rain',
            'thunderstorm': 'fas fa-bolt',
            'snow': 'fas fa-snowflake',
            'fog': 'fas fa-smog',
            'wind': 'fas fa-wind'
        };

        const iconClass = iconMap[iconCode] || 'fas fa-question';
        this.weatherIcon.className = iconClass;
    }

    displayHourlyForecast(todayHours, tomorrowHours = []) {
        const currentHour = new Date().getHours();
        this.hourlyForecast.innerHTML = '';

        // Get next 24 hours starting from current hour
        const next24Hours = [];
        
        // Add remaining hours from today
        for (let i = currentHour; i < todayHours.length; i++) {
            next24Hours.push({
                ...todayHours[i],
                isToday: true,
                hourIndex: i
            });
        }

        // Add hours from tomorrow to complete 24 hours
        const remainingHours = 24 - next24Hours.length;
        for (let i = 0; i < Math.min(remainingHours, tomorrowHours.length); i++) {
            next24Hours.push({
                ...tomorrowHours[i],
                isToday: false,
                hourIndex: i
            });
        }

        // Display forecast items
        next24Hours.forEach((hour, index) => {
            const forecastItem = this.createForecastItem(hour, index === 0);
            this.hourlyForecast.appendChild(forecastItem);
        });
    }

    createForecastItem(hourData, isCurrent = false) {
        const item = document.createElement('div');
        item.className = `forecast-item ${isCurrent ? 'current-hour' : ''}`;

        const time = new Date(`2000-01-01T${hourData.datetime}`);
        const timeString = isCurrent ? 'Now' : time.toLocaleTimeString('en-US', { 
            hour: 'numeric', 
            hour12: true 
        });

        const iconMap = {
            'clear-day': 'fas fa-sun',
            'clear-night': 'fas fa-moon',
            'partly-cloudy-day': 'fas fa-cloud-sun',
            'partly-cloudy-night': 'fas fa-cloud-moon',
            'cloudy': 'fas fa-cloud',
            'rain': 'fas fa-cloud-rain',
            'showers-day': 'fas fa-cloud-sun-rain',
            'showers-night': 'fas fa-cloud-moon-rain',
            'thunderstorm': 'fas fa-bolt',
            'snow': 'fas fa-snowflake',
            'fog': 'fas fa-smog',
            'wind': 'fas fa-wind'
        };

        const iconClass = iconMap[hourData.icon] || 'fas fa-question';

        item.innerHTML = `
            <div class="forecast-time">${timeString}</div>
            <div class="forecast-icon">
                <i class="${iconClass}"></i>
            </div>
            <div class="forecast-temp">${Math.round(hourData.temp)}°C</div>
            <div class="forecast-desc">${hourData.conditions}</div>
        `;

        return item;
    }
}

// Initialize the weather app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});
