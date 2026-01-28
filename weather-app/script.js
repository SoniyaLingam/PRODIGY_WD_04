const apiKey = 'YOUR_API_KEY_HERE'; // Replace with your OpenWeatherMap API key
const apiUrl = 'https://api.openweathermap.org/data/2.5/weather';

const locationInput = document.getElementById('location-input');
const getWeatherBtn = document.getElementById('get-weather-btn');
const useLocationBtn = document.getElementById('use-location-btn');
const weatherDisplay = document.getElementById('weather-display');

getWeatherBtn.addEventListener('click', () => {
    const location = locationInput.value.trim();
    if (location) {
        fetchWeatherByCity(location);
    } else {
        alert('Please enter a city name.');
    }
});

useLocationBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(fetchWeatherByCoords, showError);
    } else {
        alert('Geolocation is not supported by this browser.');
    }
});

function fetchWeatherByCity(city) {
    const url = `${apiUrl}?q=${city}&appid=${apiKey}&units=metric`;
    fetchWeather(url);
}

function fetchWeatherByCoords(position) {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    const url = `${apiUrl}?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    fetchWeather(url);
}

function fetchWeather(url) {
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Weather data not found.');
            }
            return response.json();
        })
        .then(data => displayWeather(data))
        .catch(error => {
            weatherDisplay.innerHTML = `<p>Error: ${error.message}</p>`;
        });
}

function displayWeather(data) {
    const { name, main, weather, wind } = data;
    const temperature = main.temp;
    const humidity = main.humidity;
    const windSpeed = wind.speed;
    const description = weather[0].description;
    const icon = weather[0].icon;

    weatherDisplay.innerHTML = `
        <div class="weather-info">
            <h2>${name}</h2>
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
            <p><strong>Temperature:</strong> ${temperature}°C</p>
            <p><strong>Conditions:</strong> ${description}</p>
            <p><strong>Humidity:</strong> ${humidity}%</p>
            <p><strong>Wind Speed:</strong> ${windSpeed} m/s</p>
        </div>
    `;
}

function showError(error) {
    switch(error.code) {
        case error.PERMISSION_DENIED:
            alert('User denied the request for Geolocation.');
            break;
        case error.POSITION_UNAVAILABLE:
            alert('Location information is unavailable.');
            break;
        case error.TIMEOUT:
            alert('The request to get user location timed out.');
            break;
        case error.UNKNOWN_ERROR:
            alert('An unknown error occurred.');
            break;
    }
}
