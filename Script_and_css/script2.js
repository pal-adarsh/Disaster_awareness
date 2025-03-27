

function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, showError, {
            enableHighAccuracy: false,  // Change to false for faster response
            timeout: 10000,             // Increase timeout to 10 sec
            maximumAge: 0               // Don't use cached location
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

    const googleMapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
    
    const locationInfo = `
        <p>Latitude: ${latitude}</p>
        <p>Longitude: ${longitude}</p>
        <p>Altitude: ${altitude} meters</p>
        <p>Google Maps Link: 
            <a href="${googleMapsLink}" target="_blank">Open in Google Maps</a>
        </p>
    `;

    document.getElementById('location-info').innerHTML = locationInfo;
    initMap(latitude, longitude);

    // Show share section
    document.getElementById("share-section").style.display = "block";
    document.getElementById("share-link").value = googleMapsLink;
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

// Copy to Clipboard
function copyLink() {
    const copyText = document.getElementById("share-link");
    copyText.select();
    document.execCommand("copy");
    alert("Location link copied to clipboard!");
}

// Share on WhatsApp
function shareOnWhatsApp() {
    const link = document.getElementById("share-link").value;
    const whatsappURL = `https://api.whatsapp.com/send?text=Check%20my%20location:%20${encodeURIComponent(link)}`;
    window.open(whatsappURL, "_blank");
}

// Share via Email
function shareOnEmail() {
    const link = document.getElementById("share-link").value;
    const emailSubject = "My Current Location";
    const emailBody = `Hey, here is my location: ${link}`;
    const mailtoURL = `mailto:?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    window.open(mailtoURL, "_blank");
}
