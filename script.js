// Mars Data Explorer - Main JavaScript

let marsMap;
let currentLocation = null;
let dataChart = null;
let autoUpdateInterval = null;

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize application
function initializeApp() {
    showLoading(true);
    
    // Backup timeout to ensure loading screen closes after maximum 5 seconds
    const maxLoadingTime = setTimeout(() => {
        console.log('Loading screen closed automatically after 5 seconds');
        showLoading(false);
    }, 5000);
    
    // Use setTimeout to ensure loading screen closes
    setTimeout(() => {
        try {
            // Initialize map
            initializeMap();
            
            // Initialize charts
            initializeChart();
            
            // Bind events
            bindEvents();
            
            // Start auto update
            startAutoUpdate();
            
            // Cancel backup timeout
            clearTimeout(maxLoadingTime);
            
            // Close loading screen
            showLoading(false);
        } catch (error) {
            console.error('Error initializing app:', error);
            clearTimeout(maxLoadingTime);
            showLoading(false);
        }
    }, 1000); // Wait one second
}

// Map variables
let currentMapLayer = 'standard';
let mapLayers = {};

// Initialize Mars map
function initializeMap() {
    // Create Mars map
    marsMap = L.map('marsMap', {
        crs: L.CRS.EPSG4326,
        center: [0, 0],
        zoom: 2,
        minZoom: 1,
        maxZoom: 8
    });

    // Add different map layers
    mapLayers.standard = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: 'Mars Data Explorer - Standard View',
        maxZoom: 8
    });

    mapLayers.satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Mars Data Explorer - Satellite View',
        maxZoom: 8
    });

    mapLayers.terrain = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        attribution: 'Mars Data Explorer - Terrain View',
        maxZoom: 8
    });

    // Add default layer
    mapLayers.standard.addTo(marsMap);

    // Add locations to map
    addLocationMarkers();
}

// Add location markers to map
function addLocationMarkers() {
    const locations = getAllLocations();
    
    locations.forEach(location => {
        const marker = L.circleMarker([location.lat, location.lng], {
            radius: 8,
            fillColor: getTemperatureColor(location.data.temperature.current),
            color: '#ffffff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(marsMap);

        // Add popup information
        const popupContent = createPopupContent(location);
        marker.bindPopup(popupContent);

        // Bind click event
        marker.on('click', function() {
            selectLocation(location.id);
        });
    });
}

// Create popup content
function createPopupContent(location) {
    const weatherDesc = getWeatherDescription(
        location.data.temperature.current,
        location.data.wind.speed,
        location.data.dust.level
    );

    return `
        <div class="popup-content">
            <h4>${location.nameEn}</h4>
            <p><strong>${location.name}</strong></p>
            <p>${location.description}</p>
            <p><small>Mission: ${location.mission}</small></p>
            <hr>
            <div class="popup-data">
                <div class="data-row">
                    <span>Temperature:</span>
                    <span style="color: ${getTemperatureColor(location.data.temperature.current)}">
                        ${location.data.temperature.current}°C
                    </span>
                </div>
                <div class="data-row">
                    <span>Radiation:</span>
                    <span style="color: ${getRadiationColor(location.data.radiation.current)}">
                        ${location.data.radiation.current} mGy/day
                    </span>
                </div>
                <div class="data-row">
                    <span>Humidity:</span>
                    <span style="color: ${getHumidityColor(location.data.humidity.current)}">
                        ${location.data.humidity.current}%
                    </span>
                </div>
                <div class="data-row">
                    <span>UV Index:</span>
                    <span style="color: ${getUVIndexColor(location.data.uvIndex.current)}">
                        ${location.data.uvIndex.current}
                    </span>
                </div>
                <div class="data-row">
                    <span>Elevation:</span>
                    <span style="color: ${getElevationColor(location.elevation)}">
                        ${location.elevation} km
                    </span>
                </div>
                <div class="data-row">
                    <span>Wind Speed:</span>
                    <span>${location.data.wind.speed} m/s ${location.data.wind.direction}</span>
                </div>
            </div>
            <p class="weather-desc">${weatherDesc}</p>
        </div>
    `;
}

// Select location
function selectLocation(locationId) {
    const location = getLocationData(locationId);
    if (!location) return;

    currentLocation = location;
    updateLocationDisplay(location);
    updateChart(location);
    
    // Update marker colors
    updateMarkerColors();
}

// Reset chart to general view
function resetChartToGeneral() {
    if (!dataChart) return;
    
    const timeData = getTimeSeriesData();
    dataChart.data.labels = timeData.temperature.labels;
    dataChart.data.datasets[0].data = timeData.temperature.data;
    dataChart.data.datasets[1].data = timeData.radiation.data;
    dataChart.options.plugins.title.text = 'Mars Time Series Data (Last 30 Days)';
    dataChart.update('active');
}

// Update location data display
function updateLocationDisplay(location) {
    const locationDataDiv = document.getElementById('locationData');
    const weatherDesc = getWeatherDescription(
        location.data.temperature.current,
        location.data.wind.speed,
        location.data.dust.level
    );

    locationDataDiv.innerHTML = `
        <div class="location-details">
            <h4>${location.nameEn}</h4>
            <p class="location-en">${location.name}</p>
            <p class="location-desc">${location.description}</p>
            <div class="weather-info">
                <p class="weather-description">${weatherDesc}</p>
                <p class="last-updated">Last updated: ${new Date().toLocaleString('en-US')}</p>
            </div>
        </div>
    `;

    // Update environmental data
    updateEnvironmentalData(location);
}

// Update environmental data
// Update environmental data
function updateEnvironmentalData(location) {
    document.getElementById('temperatureValue').textContent =
        location.data.temperature.current.toFixed(1);
    document.getElementById('radiationValue').textContent =
        location.data.radiation.current.toFixed(2);
    document.getElementById('pressureValue').textContent =
        location.data.atmosphere.pressure;
    document.getElementById('windSpeedValue').textContent =
        location.data.wind.speed.toFixed(1);
    document.getElementById('humidityValue').textContent =
        location.data.humidity.current.toFixed(2);
    document.getElementById('uvIndexValue').textContent =
        location.data.uvIndex.current.toFixed(1);
    document.getElementById('elevationValue').textContent =
        location.elevation.toFixed(1);
    document.getElementById('bacteriaDensityValue').textContent =
        location.data.bacteriaDensity.current.toFixed(2);
    // Update data colors
    const tempElement = document.getElementById('temperatureValue');
    const radElement = document.getElementById('radiationValue');
    const humidityElement = document.getElementById('humidityValue');
    const uvElement = document.getElementById('uvIndexValue');
    const elevationElement = document.getElementById('elevationValue');
    const bacteriaDensityElement = document.getElementById('bacteriaDensityValue');

    tempElement.style.color = getTemperatureColor(location.data.temperature.current);
    radElement.style.color = getRadiationColor(location.data.radiation.current);
    humidityElement.style.color = getHumidityColor(location.data.humidity.current);
    uvElement.style.color = getUVIndexColor(location.data.uvIndex.current);
    elevationElement.style.color = getElevationColor(location.elevation);
    bacteriaDensityElement.style.color = getBacteriaDensityColor(location.data.bacteriaDensity.current);
}

// Initialize chart
function initializeChart() {
    const ctx = document.getElementById('dataChart').getContext('2d');
    const timeData = getTimeSeriesData();
    
    dataChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: timeData.temperature.labels,
            datasets: [{
                label: 'Temperature (°C)',
                data: timeData.temperature.data,
                borderColor: '#ff6b35',
                backgroundColor: 'rgba(255, 107, 53, 0.15)',
                borderWidth: 3,
                pointBackgroundColor: '#ff6b35',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 8,
                tension: 0.4,
                fill: true,
                yAxisID: 'y'
            }, {
                label: 'Radiation (mGy/day)',
                data: timeData.radiation.data,
                borderColor: '#4a90e2',
                backgroundColor: 'rgba(74, 144, 226, 0.15)',
                borderWidth: 3,
                pointBackgroundColor: '#4a90e2',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 8,
                tension: 0.4,
                fill: true,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index'
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Mars Time Series Data (Last 30 Days)',
                    color: '#ffffff',
                    font: {
                        size: 16,
                        weight: 'bold'
                    }
                },
                legend: {
                    labels: {
                        color: '#ffffff',
                        font: {
                            size: 12,
                            weight: 'bold'
                        },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(26, 26, 46, 0.9)',
                    titleColor: '#ff6b35',
                    bodyColor: '#ffffff',
                    borderColor: '#4a90e2',
                    borderWidth: 1,
                    cornerRadius: 10,
                    displayColors: true
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#b8c5d6',
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)',
                        lineWidth: 1
                    },
                    border: {
                        color: 'rgba(255, 255, 255, 0.2)'
                    }
                },
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    ticks: {
                        color: '#ff6b35',
                        font: {
                            size: 11,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        color: 'rgba(255, 107, 53, 0.1)',
                        lineWidth: 1
                    },
                    border: {
                        color: 'rgba(255, 107, 53, 0.3)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    ticks: {
                        color: '#4a90e2',
                        font: {
                            size: 11,
                            weight: 'bold'
                        }
                    },
                    grid: {
                        drawOnChartArea: false,
                        color: 'rgba(74, 144, 226, 0.1)',
                        lineWidth: 1
                    },
                    border: {
                        color: 'rgba(74, 144, 226, 0.3)'
                    }
                }
            }
        }
    });
}

// Update chart
function updateChart(location) {
    if (!dataChart || !location) return;

    // Generate time series data for selected location
    const timeData = generateLocationTimeSeries(location);
    
    // Update data
    dataChart.data.labels = timeData.labels;
    dataChart.data.datasets[0].data = timeData.temperature;
    dataChart.data.datasets[1].data = timeData.radiation;
    
    // Update chart title
    dataChart.options.plugins.title.text = `Time Series Data - ${location.nameEn} (Last 30 Days)`;
    
    // Update chart with smooth animation
    dataChart.update('active');
}

// Generate time series data for specific location
function generateLocationTimeSeries(location) {
    const days = 30;
    const labels = [];
    const temperature = [];
    const radiation = [];
    
    const today = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('en-US'));
        
        // Create more realistic data variation
        const dayOfYear = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
        const seasonalVariation = Math.sin((dayOfYear / 365) * 2 * Math.PI) * 5; // Seasonal variation
        
        const tempVariation = (Math.random() - 0.5) * 15 + seasonalVariation;
        const radVariation = (Math.random() - 0.5) * 0.15;
        
        // Add daily pattern to data
        const hourVariation = Math.sin((i / 30) * 2 * Math.PI) * 3;
        
        const finalTemp = Math.max(
            location.data.temperature.min,
            Math.min(
                location.data.temperature.max,
                location.data.temperature.current + tempVariation + hourVariation
            )
        );
        
        const finalRad = Math.max(0.2, 
            Math.min(1.0, 
                location.data.radiation.current + radVariation
            )
        );
        
        temperature.push(parseFloat(finalTemp.toFixed(1)));
        radiation.push(parseFloat(finalRad.toFixed(2)));
    }
    
    return { labels, temperature, radiation };
}

// Update marker colors
function updateMarkerColors() {
    const locations = getAllLocations();
    const dataType = document.getElementById('dataTypeSelect').value;
    
    marsMap.eachLayer(layer => {
        if (layer instanceof L.CircleMarker) {
            const lat = layer.getLatLng().lat;
            const lng = layer.getLatLng().lng;
            const location = locations.find(loc => 
                Math.abs(loc.lat - lat) < 0.1 && Math.abs(loc.lng - lng) < 0.1
            );
            
            if (location) {
                let color;
                switch (dataType) {
                    case 'temperature':
                        color = getTemperatureColor(location.data.temperature.current);
                        break;
                    case 'radiation':
                        color = getRadiationColor(location.data.radiation.current);
                        break;
                    case 'humidity':
                        color = getHumidityColor(location.data.humidity.current);
                        break;
                    case 'uvIndex':
                        color = getUVIndexColor(location.data.uvIndex.current);
                        break;
                    case 'elevation':
                        color = getElevationColor(location.elevation);
                        break;
                    default:
                        color = '#4a90e2'; // Default color for atmosphere
                }
                
                layer.setStyle({ fillColor: color });
            }
        }
    });
}

// Bind events
function bindEvents() {
    // Refresh button
    document.getElementById('refreshBtn').addEventListener('click', refreshData);
    
    // Export button
    document.getElementById('exportBtn').addEventListener('click', showExportModal);
    
    // Change data type
    document.getElementById('dataTypeSelect').addEventListener('change', function() {
        updateMarkerColors();
        // Update chart if there's a selected location
        if (currentLocation) {
            updateChart(currentLocation);
        }
    });
    
    // Toggle map layers
    document.getElementById('toggleSatellite').addEventListener('click', () => toggleMapLayer('satellite'));
    document.getElementById('toggleTerrain').addEventListener('click', () => toggleMapLayer('terrain'));
    
    // Close modal
    document.querySelector('.close').addEventListener('click', closeExportModal);
    
    // Export buttons
    document.getElementById('exportCSV').addEventListener('click', () => exportData('csv'));
    document.getElementById('exportJSON').addEventListener('click', () => exportData('json'));
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('exportModal');
        if (event.target === modal) {
            closeExportModal();
        }
    });
}

// Refresh data
function refreshData() {
    showLoading(true);
    
    // Update current data
    if (currentLocation) {
        const updatedLocation = updateLocationData(currentLocation.id);
        if (updatedLocation) {
            currentLocation = updatedLocation;
            updateLocationDisplay(updatedLocation);
            updateChart(updatedLocation);
        }
    }
    
    // Update markers
    updateMarkerColors();
    
    // Update general chart
    if (dataChart) {
        const timeData = getTimeSeriesData();
        dataChart.data.labels = timeData.temperature.labels;
        dataChart.data.datasets[0].data = timeData.temperature.data;
        dataChart.data.datasets[1].data = timeData.radiation.data;
        dataChart.update('active');
    }
    
    setTimeout(() => {
        showLoading(false);
    }, 1000);
}

// Start auto update
function startAutoUpdate() {
    // Update data every 30 seconds
    autoUpdateInterval = setInterval(() => {
        if (currentLocation) {
            const updatedLocation = updateLocationData(currentLocation.id);
            if (updatedLocation) {
                currentLocation = updatedLocation;
                updateLocationDisplay(updatedLocation);
                updateChart(updatedLocation);
            }
        }
        
        // Update general chart as well
        if (dataChart) {
            const timeData = getTimeSeriesData();
            dataChart.data.labels = timeData.temperature.labels;
            dataChart.data.datasets[0].data = timeData.temperature.data;
            dataChart.data.datasets[1].data = timeData.radiation.data;
            dataChart.update('none'); // Update without animation
        }
    }, 30000);
}

// Stop auto update
function stopAutoUpdate() {
    if (autoUpdateInterval) {
        clearInterval(autoUpdateInterval);
        autoUpdateInterval = null;
    }
}

// Show/hide loading screen
function showLoading(show) {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        if (show) {
            overlay.style.display = 'flex';
            overlay.style.opacity = '1';
        } else {
            // Add fade out effect
            overlay.style.opacity = '0';
            setTimeout(() => {
                overlay.style.display = 'none';
            }, 300);
        }
    }
}

// Show export modal
function showExportModal() {
    document.getElementById('exportModal').style.display = 'block';
}

// Close export modal
function closeExportModal() {
    document.getElementById('exportModal').style.display = 'none';
}

// Export data
function exportData(format) {
    if (!currentLocation) {
        alert('Please select a location first');
        return;
    }
    
    let data, filename, mimeType;
    
    if (format === 'csv') {
        data = convertToCSV(currentLocation);
        filename = `mars_data_${currentLocation.nameEn.replace(/\s+/g, '_')}.csv`;
        mimeType = 'text/csv';
    } else {
        data = JSON.stringify(currentLocation, null, 2);
        filename = `mars_data_${currentLocation.nameEn.replace(/\s+/g, '_')}.json`;
        mimeType = 'application/json';
    }
    
    // Create download link
    const blob = new Blob([data], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    closeExportModal();
}

// Convert data to CSV
function convertToCSV(location) {
    const headers = ['Parameter', 'Value', 'Unit'];
    const rows = [
        ['Location Name', location.nameEn, ''],
        ['Arabic Name', location.name, ''],
        ['Type', location.type, ''],
        ['Current Temperature', location.data.temperature.current, '°C'],
        ['Min Temperature', location.data.temperature.min, '°C'],
        ['Max Temperature', location.data.temperature.max, '°C'],
        ['Radiation Level', location.data.radiation.current, 'mGy/day'],
        ['Atmospheric Pressure', location.data.atmosphere.pressure, 'Pa'],
        ['Wind Speed', location.data.wind.speed, 'm/s'],
        ['Wind Direction', location.data.wind.direction, ''],
        ['Dust Level', location.data.dust.level, ''],
        ['Visibility', location.data.dust.visibility, ''],
        ['Humidity', location.data.humidity.current, '%'],
        ['UV Index', location.data.uvIndex.current, 'index'],
        ['Elevation', location.elevation, 'km'],
        ['CO2', location.data.atmosphere.composition.co2, '%'],
        ['N2', location.data.atmosphere.composition.n2, '%'],
        ['Ar', location.data.atmosphere.composition.ar, '%'],
        ['O2', location.data.atmosphere.composition.o2, '%'],
        ['CO', location.data.atmosphere.composition.co, '%']
    ];
    
    const csvContent = [headers, ...rows]
        .map(row => row.map(field => `"${field}"`).join(','))
        .join('\n');
    
    return csvContent;
}

// Toggle map layers
function toggleMapLayer(layerType) {
    // Remove current layer
    marsMap.removeLayer(mapLayers[currentMapLayer]);
    
    // Add new layer
    mapLayers[layerType].addTo(marsMap);
    currentMapLayer = layerType;
    
    // Update button text
    const satelliteBtn = document.getElementById('toggleSatellite');
    const terrainBtn = document.getElementById('toggleTerrain');
    
    if (layerType === 'satellite') {
        satelliteBtn.innerHTML = '<i class="fas fa-map"></i> Standard View';
        satelliteBtn.onclick = () => toggleMapLayer('standard');
    } else if (layerType === 'terrain') {
        terrainBtn.innerHTML = '<i class="fas fa-map"></i> Standard View';
        terrainBtn.onclick = () => toggleMapLayer('standard');
    } else {
        satelliteBtn.innerHTML = '<i class="fas fa-satellite"></i> Satellite View';
        terrainBtn.innerHTML = '<i class="fas fa-mountain"></i> Terrain View';
        satelliteBtn.onclick = () => toggleMapLayer('satellite');
        terrainBtn.onclick = () => toggleMapLayer('terrain');
    }
}

// Cleanup when closing page
window.addEventListener('beforeunload', function() {
    stopAutoUpdate();
});