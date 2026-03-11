/**
 * E-MMKB - Islamic Center Website
 * Qibla Direction JavaScript Functions
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Default coordinates for the mosque (Kota Bharu, Kelantan)
    const defaultLatitude = 6.1333;
    const defaultLongitude = 102.2417;
    
    // Coordinates of the Kaaba in Mecca
    const kaabaLatitude = 21.4225;
    const kaabaLongitude = 39.8262;
    
    // Elements
    const qiblaCompass = document.getElementById('qibla-compass');
    const compassArrow = document.getElementById('compass-arrow');
    const qiblaAngleElement = document.getElementById('qibla-angle');
    const qiblaDirectionElement = document.getElementById('qibla-direction');
    const calibrateBtn = document.getElementById('calibrate-btn');
    const getLocationBtn = document.getElementById('get-location-btn');
    
    // Variables for qibla calculation
    let userLatitude = defaultLatitude;
    let userLongitude = defaultLongitude;
    let qiblaAngle = 0;
    let compassHeading = 0;
    let map = null;
    let qiblaLine = null;
    
    // Initialize with default location
    calculateQibla(userLatitude, userLongitude);
    
    // Get user's location when Get My Location button is clicked
    if (getLocationBtn) {
        getLocationBtn.addEventListener('click', function() {
            if (navigator.geolocation) {
                qiblaDirectionElement.textContent = 'Getting your location...';
                
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        userLatitude = position.coords.latitude;
                        userLongitude = position.coords.longitude;
                        
                        calculateQibla(userLatitude, userLongitude);
                        
                        // Update the map if it exists
                        if (map) {
                            updateQiblaMap();
                        }
                        
                        qiblaDirectionElement.textContent = `Qibla direction calculated from your current location`;
                    },
                    (error) => {
                        console.error('Geolocation error:', error);
                        qiblaDirectionElement.textContent = `Error getting location. Using default location.`;
                    }
                );
            } else {
                qiblaDirectionElement.textContent = `Geolocation is not supported by this browser. Using default location.`;
            }
        });
    }
    
    // Start compass calibration when button is clicked
    if (calibrateBtn) {
        calibrateBtn.addEventListener('click', function() {
            // Request device orientation permission and start compass
            if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
                // iOS 13+ needs permission
                DeviceOrientationEvent.requestPermission()
                    .then(response => {
                        if (response === 'granted') {
                            startCompass();
                            qiblaDirectionElement.textContent = 'Compass calibrated. Point your device in different directions to calibrate further.';
                        } else {
                            qiblaDirectionElement.textContent = 'Permission to access device orientation was denied.';
                        }
                    })
                    .catch(error => {
                        console.error('Error requesting device orientation permission:', error);
                        qiblaDirectionElement.textContent = 'Error accessing compass. Try manual calibration.';
                    });
            } else {
                // Other browsers
                startCompass();
                qiblaDirectionElement.textContent = 'Compass calibrated. Point your device in different directions to calibrate further.';
            }
        });
    }
    
    // Function to calculate qibla direction
    function calculateQibla(latitude, longitude) {
        // Convert degrees to radians
        const lat1 = toRadians(latitude);
        const lon1 = toRadians(longitude);
        const lat2 = toRadians(kaabaLatitude);
        const lon2 = toRadians(kaabaLongitude);
        
        // Calculate qibla direction using the great circle formula
        const y = Math.sin(lon2 - lon1);
        const x = Math.cos(lat1) * Math.tan(lat2) - Math.sin(lat1) * Math.cos(lon2 - lon1);
        
        // Calculate the angle in degrees
        let angle = Math.atan2(y, x) * (180 / Math.PI);
        
        // Normalize to 0-360 degrees
        angle = (angle + 360) % 360;
        
        // Update the qibla angle
        qiblaAngle = angle;
        
        // Update the UI
        if (qiblaAngleElement) {
            qiblaAngleElement.textContent = `${Math.round(angle)}° from North`;
        }
        
        // Update the arrow direction if compass is not active
        if (compassArrow && !window.compassActive) {
            compassArrow.style.transform = `translate(-50%, -100%) rotate(${angle}deg)`;
        }
    }
    
    // Function to start the compass
    function startCompass() {
        window.compassActive = true;
        
        // Listen for device orientation changes
        window.addEventListener('deviceorientation', handleOrientation, true);
    }
    
    // Function to handle device orientation changes
    function handleOrientation(event) {
        // Get the compass heading (alpha)
        let heading = event.alpha;
        
        // Some browsers use different reference frames, normalize to 0-360
        heading = (heading + 360) % 360;
        
        // Update compass heading
        compassHeading = heading;
        
        // Calculate the absolute qibla direction
        const absoluteQiblaDirection = (qiblaAngle - heading + 360) % 360;
        
        // Update the compass arrow direction
        if (compassArrow) {
            compassArrow.style.transform = `translate(-50%, -100%) rotate(${absoluteQiblaDirection}deg)`;
        }
        
        // Update the qibla direction text
        if (qiblaDirectionElement) {
            const cardinalDirection = getCardinalDirection(absoluteQiblaDirection);
            qiblaDirectionElement.textContent = `Turn your device ${cardinalDirection} to face the Qibla`;
        }
    }
    
    // Function to initialize the qibla map
    window.initQiblaMap = function() {
        const mapContainer = document.getElementById('qibla-map');
        if (!mapContainer) return;
        
        // Create a map centered at the user's location
        map = new google.maps.Map(mapContainer, {
            zoom: 3,
            center: {lat: userLatitude, lng: userLongitude},
            mapTypeId: 'roadmap'
        });
        
        // Add a marker for the user's location
        const userMarker = new google.maps.Marker({
            position: {lat: userLatitude, lng: userLongitude},
            map: map,
            title: 'Your Location',
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 10,
                fillColor: '#4285F4',
                fillOpacity: 1,
                strokeColor: '#FFFFFF',
                strokeWeight: 2
            }
        });
        
        // Add a marker for the Kaaba
        const kaabaMarker = new google.maps.Marker({
            position: {lat: kaabaLatitude, lng: kaabaLongitude},
            map: map,
            title: 'Kaaba, Mecca',
            icon: {
                url: 'assets/mosque-icon.svg',
                scaledSize: new google.maps.Size(40, 40)
            }
        });
        
        // Add info window for the Kaaba marker
        const infoWindow = new google.maps.InfoWindow({
            content: '<div><h5>Kaaba, Mecca</h5><p>The most sacred site in Islam</p></div>'
        });
        
        kaabaMarker.addListener('click', function() {
            infoWindow.open(map, kaabaMarker);
        });
        
        // Draw the qibla line
        updateQiblaMap();
        
        // Fit bounds to show both markers
        const bounds = new google.maps.LatLngBounds();
        bounds.extend({lat: userLatitude, lng: userLongitude});
        bounds.extend({lat: kaabaLatitude, lng: kaabaLongitude});
        map.fitBounds(bounds);
    };
    
    // Function to update the qibla line on the map
    function updateQiblaMap() {
        if (!map) return;
        
        // Remove previous line if it exists
        if (qiblaLine) {
            qiblaLine.setMap(null);
        }
        
        // Create the qibla line
        qiblaLine = new google.maps.Polyline({
            path: [
                {lat: userLatitude, lng: userLongitude},
                {lat: kaabaLatitude, lng: kaabaLongitude}
            ],
            geodesic: true,
            strokeColor: '#FF0000',
            strokeOpacity: 1.0,
            strokeWeight: 2
        });
        
        // Add the line to the map
        qiblaLine.setMap(map);
    }
    
    // Helper function to convert degrees to radians
    function toRadians(degrees) {
        return degrees * (Math.PI / 180);
    }
    
    // Helper function to get cardinal direction from angle
    function getCardinalDirection(angle) {
        const directions = ['North', 'Northeast', 'East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest'];
        return directions[Math.round(angle / 45) % 8];
    }
});
