// weather api and other stuff

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // function updateWeather() {
    //     const apiKey = "3bda9fb4f7d808a621c9495a097d8379"; // Replace with your OpenWeatherMap API key
    //     const city = "Mumbai"; // Change this to your preferred city
    //     const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    //     fetch(apiUrl)
    //         .then(response => response.json())
    //         .then(data => {
    //             document.getElementById('city-name').textContent = `📍 ${data.name}`;
    //             document.getElementById('temperature').textContent = `${data.main.temp}°C`;
    //             document.getElementById('wind-speed').textContent = `${data.wind.speed} km/h`;
    //             document.getElementById('humidity').textContent = `${data.main.humidity}%`;

    //             // Update weather icon
    //             const iconCode = data.weather[0].icon;
    //             document.getElementById('weather-icon').src = `http://openweathermap.org/img/wn/${iconCode}@2x.png`;
    //         })
    //         .catch(error => {
    //             console.error("Error fetching weather data:", error);
    //             document.getElementById('city-name').textContent = "⚠️ Unable to load weather!";
    //         });
    // }

    // updateWeather();
    // setInterval(updateWeather, 60000); // Update every 60 seconds

    // Simulated weather data (replace with real API in production)
    // function updateWeather() {
    //     const temperature = Math.round(Math.random() * 30 + 10);
    //     const windSpeed = Math.round(Math.random() * 20 + 5);
    //     const humidity = Math.round(Math.random() * 60 + 30);

    //     document.getElementById('temperature').textContent = `${temperature}°C`;
    //     document.getElementById('wind-spee').textContent = `${windSpeed} km/h`;
    //     document.getElementById('humidity').textContent = `${humidity}%`;
    // }

    // updateWeather();
    // setInterval(updateWeather, 60000); // Update every minute

    // Simulated alerts (replace with real data in production)
    const alerts = [
        { type: 'warning', message: 'Heavy rainfall expected in the next 24 hours.' },
        { type: 'danger', message: 'Flash flood warning for low-lying areas.' },
        { type: 'info', message: 'High winds expected tonight. Secure loose objects.' }
    ];

    const alertsContainer = document.getElementById('alerts-container');
    alerts.forEach(alert => {
        const alertElement = document.createElement('div');
        alertElement.className = `alert alert-${alert.type} mb-4`;
        alertElement.innerHTML = `
            <i data-lucide="${alert.type === 'danger' ? 'alert-triangle' : 'alert-circle'}"></i>
            <span>${alert.message}</span>
        `;
        alertsContainer.appendChild(alertElement);
    });

    // Location sharing functionality
    const locationInput = document.getElementById('location-input');
    const shareLocationBtn = document.getElementById('share-location-btn');
    const sharingStatus = document.getElementById('sharing-status');
    let isSharing = false;
    let map, marker;

    // Initialize map
    map = L.map('map').setView([0, 0], 2);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    shareLocationBtn.addEventListener('click', () => {
        isSharing = !isSharing;
        if (isSharing) {
            if ('geolocation' in navigator) {
                navigator.geolocation.getCurrentPosition((position) => {
                    const { latitude, longitude } = position.coords;
                    locationInput.value = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
                    updateMap(latitude, longitude);
                    shareLocationBtn.textContent = 'Stop Sharing';
                    sharingStatus.classList.remove('hidden');
                }, () => {
                    alert('Unable to retrieve your location');
                    isSharing = false;
                });
            } else {
                alert('Geolocation is not supported by your browser');
                isSharing = false;
            }
        } else {
            shareLocationBtn.textContent = 'Share Location';
            sharingStatus.classList.add('hidden');
            if (marker) {
                map.removeLayer(marker);
            }
        }
    });

    function updateMap(lat, lon) {
        map.setView([lat, lon], 13);
        if (marker) {
            map.removeLayer(marker);
        }
        marker = L.marker([lat, lon]).addTo(map);
    }

    // Enable notifications button
    const enableNotificationsBtn = document.getElementById('enable-notifications');
    enableNotificationsBtn.addEventListener('click', () => {
        if ('Notification' in window) {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    new Notification('DisasterAware', {
                        body: 'You will now receive important alerts and notifications.',
                        icon: '/path/to/icon.png'
                    });
                }
            });
        } else {
            alert('Your browser does not support notifications');
        }
    });

    // Emergency call buttons
    const emergencyButtons = document.querySelectorAll('#emergency .btn');
    emergencyButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const service = e.target.textContent.includes('Emergency Services') ? '911' : 'Fire Brigade';
            if (confirm(`This will simulate a call to ${service}. In a real emergency, please dial the appropriate emergency number directly.`)) {
                alert(`Simulating call to ${service}...`);
            }
        });
    });

    // Preparedness guide download
    const preparednessGuideLink = document.getElementById('preparedness-guide');
    preparednessGuideLink.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Downloading preparedness guide... (In a real application, this would initiate a file download)');
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // Other existing code...

    const enableNotificationsBtn = document.getElementById('enable-notifications');
    const emailSection = document.getElementById('email-section');
    const emailInput = document.getElementById('email-input');
    const submitEmailBtn = document.getElementById('submit-email');

    enableNotificationsBtn.addEventListener('click', () => {
        enableNotificationsBtn.classList.add('hidden');
        emailSection.classList.remove('hidden');
    });

    submitEmailBtn.addEventListener('click', () => {
        const email = emailInput.value;
        if (email) {
            // Hide the email input section
            emailSection.classList.add('hidden');
            
            // Show confirmation message
            const confirmationMessage = document.createElement('p');
            confirmationMessage.textContent = `Thank you! Notifications will be sent to ${email}.`;
            confirmationMessage.className = 'text-green-500'; // Optional styling
            confirmationMessage.style.marginBottom = '50px';

            emailSection.parentElement.appendChild(confirmationMessage);

            // Optional: Reset the email input
            emailInput.value = '';

            // You can add further logic to send the email to the server or store it
        } else {
            alert('Please enter a valid email address.');
        }
    });
});

