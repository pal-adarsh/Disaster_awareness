document.addEventListener("DOMContentLoaded", () => {
        const apiKey = "3bda9fb4f7d808a621c9495a097d8379"; // Your OpenWeatherMap API Key
        const locationElement = document.getElementById("location");
        const tempElement = document.getElementById("temperature");
        const windElement = document.getElementById("wind-speed");
        const humidityElement = document.getElementById("humidity");
        const weatherIcon = document.getElementById("weather-icon");

        // Function to fetch weather data
        function fetchWeather(lat, lon) {
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

            fetch(url)
                .then(response => response.json())
                .then(data => {
                    locationElement.innerText = data.name; // City Name
                    tempElement.innerText = `${data.main.temp}°C`; // Temperature
                    windElement.innerText = `${data.wind.speed} km/h`; // Wind Speed
                    humidityElement.innerText = `${data.main.humidity}%`; // Humidity
                    
                    // Set Weather Icon
                    const iconCode = data.weather[0].icon;
                    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
                    weatherIcon.alt = data.weather[0].description;
                })
                .catch(error => {
                    console.error("Error fetching weather:", error);
                    locationElement.innerText = "Location not found";
                });
        }

        // Get User Location Automatically
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                position => {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;
                    fetchWeather(lat, lon);
                },
                error => {
                    console.error("Geolocation error:", error);
                    locationElement.innerText = "Location access denied";
                }
            );
        } else {
            locationElement.innerText = "Geolocation not supported";
        }
    });
    