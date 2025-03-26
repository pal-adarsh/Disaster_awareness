// Getting live location of user and showing it on google map
        function getLocation() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(showPosition, showError, {
                    enableHighAccuracy: true,
                    timeout: 5000,
                    maximumAge: 0
                });
            } else {
                document.getElementById('location-info').innerHTML = 
                    "Geolocation is not supported by this browser.";
            }
        }

        function showPosition(position) {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            const altitude = position.coords.altitude || "Not available";

            const locationInfo = `
                <p>Latitude: ${latitude}</p>
                <p>Longitude: ${longitude}</p>
                <p>Altitude: ${altitude} meters</p>
                <p>Google Maps Link: 
                    <a href="https://www.google.com/maps?q=${latitude},${longitude}" target="_blank">
                        Open in Google Maps
                    </a>
                </p>
            `;

            document.getElementById('location-info').innerHTML = locationInfo;
            initMap(latitude, longitude);
        }

        function initMap(lat, lng) {
            const map = new google.maps.Map(document.getElementById("map"), {
                center: { lat: lat, lng: lng },
                zoom: 15
            });

            new google.maps.Marker({
                position: { lat: lat, lng: lng },
                map: map,
                title: "Your Location"
            });
        }

        function showError(error) {
            let errorMessage;
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    errorMessage = "User denied the request for Geolocation.";
                    break;
                case error.POSITION_UNAVAILABLE:
                    errorMessage = "Location information is unavailable.";
                    break;
                case error.TIMEOUT:
                    errorMessage = "The request to get user location timed out.";
                    break;
                case error.UNKNOWN_ERROR:
                    errorMessage = "An unknown error occurred.";
                    break;
            }
            document.getElementById('location-info').innerHTML = errorMessage;
        }
