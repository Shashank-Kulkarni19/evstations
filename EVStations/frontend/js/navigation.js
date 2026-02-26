let watchId = null;
let currentRoute = null;
let destinationMarker = null;
let userMarker = null;
let routeLayer = null;

// Initialize real-time navigation
function initializeNavigation(map) {
    if (!map) return;
    
    // Create user location marker with custom icon
    userMarker = L.marker([0, 0], {
        icon: L.divIcon({
            className: 'user-marker',
            html: '<div class="user-dot"><div class="user-pulse"></div></div>',
            iconSize: [20, 20]
        })
    });

    // Add custom CSS for user marker
    const style = document.createElement('style');
    style.textContent = `
        .user-marker {
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .user-dot {
            width: 20px;
            height: 20px;
            background: #2980b9;
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 0 10px rgba(0,0,0,0.5);
            position: relative;
        }
        .user-pulse {
            position: absolute;
            width: 100%;
            height: 100%;
            background: rgba(41, 128, 185, 0.3);
            border-radius: 50%;
            animation: pulse 1.5s infinite;
        }
        @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            100% { transform: scale(3); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Start real-time navigation
function startNavigation(map, destination) {
    if (!map || !destination) return;

    // Clear existing navigation
    stopNavigation();

    // Create destination marker
    destinationMarker = L.marker([destination.lat, destination.lng], {
        icon: L.icon({
            iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            shadowSize: [41, 41]
        })
    }).addTo(map);

    // Initialize route layer
    routeLayer = L.layerGroup().addTo(map);

    // Start watching user's position
    watchId = navigator.geolocation.watchPosition(
        (position) => updateNavigation(map, position, destination),
        (error) => console.error('Error getting location:', error),
        {
            enableHighAccuracy: true,
            maximumAge: 0,
            timeout: 5000
        }
    );

    userMarker.addTo(map);
}

// Update navigation with new position
async function updateNavigation(map, position, destination) {
    const userLocation = {
        lat: position.coords.latitude,
        lng: position.coords.longitude
    };

    // Update user marker position
    userMarker.setLatLng([userLocation.lat, userLocation.lng]);

    // Update route
    try {
        const response = await fetch(`https://router.project-osrm.org/route/v1/driving/${userLocation.lng},${userLocation.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson`);
        const data = await response.json();

        if (data.routes && data.routes.length > 0) {
            // Clear previous route
            routeLayer.clearLayers();

            // Draw new route
            const route = L.geoJSON(data.routes[0].geometry, {
                style: {
                    color: '#3498db',
                    weight: 6,
                    opacity: 0.7
                }
            }).addTo(routeLayer);

            // Update route information
            const distance = (data.routes[0].distance / 1000).toFixed(1); // km
            const duration = Math.round(data.routes[0].duration / 60); // minutes

            // Update navigation info
            updateNavigationInfo(distance, duration);

            // Auto-zoom to show entire route
            const bounds = route.getBounds();
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    } catch (error) {
        console.error('Error updating route:', error);
    }
}

// Update navigation information display
function updateNavigationInfo(distance, duration) {
    const infoDiv = document.getElementById('navigation-info');
    if (infoDiv) {
        infoDiv.innerHTML = `
            <div class="nav-info">
                <div class="nav-item">
                    <i class="fas fa-road"></i>
                    <span>${distance} km</span>
                </div>
                <div class="nav-item">
                    <i class="fas fa-clock"></i>
                    <span>${duration} min</span>
                </div>
            </div>
        `;
    }
}

// Stop navigation
function stopNavigation() {
    if (watchId) {
        navigator.geolocation.clearWatch(watchId);
        watchId = null;
    }

    if (userMarker) {
        userMarker.remove();
    }

    if (destinationMarker) {
        destinationMarker.remove();
        destinationMarker = null;
    }

    if (routeLayer) {
        routeLayer.clearLayers();
        routeLayer.remove();
        routeLayer = null;
    }

    const infoDiv = document.getElementById('navigation-info');
    if (infoDiv) {
        infoDiv.innerHTML = '';
    }
}

// Export functions
window.navigation = {
    initialize: initializeNavigation,
    start: startNavigation,
    stop: stopNavigation
}; 