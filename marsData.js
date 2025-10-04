// Mars Data Explorer - Mars Experimental Data

// Data for different locations on Mars
const marsLocations = [
    {
        id: 1,
        name: "فوهة جيزيرو",
        nameEn: "Jezero Crater",
        lat: 18.38,
        lng: 77.58,
        type: "crater",
        description: "موقع هبوط مركبة بيرسيفيرانس - بحيرة قديمة",
        elevation: -2.5,
        mission: "Perseverance Rover",
        data: {
            temperature: {
                current: -65,
                min: -90,
                max: -20,
                unit: "°C"
            },
            radiation: {
                current: 0.64,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 610,
                unit: "Pa",
                composition: {
                    co2: 95.32,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 3.2,
                direction: "NW",
                unit: "m/s"
            },
            dust: {
                level: "moderate",
                visibility: "15 km"
            },
            humidity: {
                current: 0.03,
                unit: "%"
            },
            uvIndex: {
                current: 8.5,
                unit: "index"
            }
        }
    },
    {
        id: 2,
        name: "جبل أوليمبوس",
        nameEn: "Olympus Mons",
        lat: 18.65,
        lng: 226.2,
        type: "volcano",
        description: "أعلى جبل في النظام الشمسي",
        elevation: 21.9,
        mission: "Mars Global Surveyor",
        data: {
            temperature: {
                current: -120,
                min: -150,
                max: -80,
                unit: "°C"
            },
            radiation: {
                current: 0.85,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 30,
                unit: "Pa",
                composition: {
                    co2: 95.32,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 8.5,
                direction: "E",
                unit: "m/s"
            },
            dust: {
                level: "low",
                visibility: "50 km"
            },
            humidity: {
                current: 0.01,
                unit: "%"
            },
            uvIndex: {
                current: 12.0,
                unit: "index"
            }
        }
    },
    {
        id: 3,
        name: "وادي مارينر",
        nameEn: "Valles Marineris",
        lat: -13.9,
        lng: 300.8,
        type: "canyon",
        description: "أكبر وادي في النظام الشمسي",
        data: {
            temperature: {
                current: -45,
                min: -70,
                max: -10,
                unit: "°C"
            },
            radiation: {
                current: 0.72,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 800,
                unit: "Pa",
                composition: {
                    co2: 95.32,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 2.1,
                direction: "S",
                unit: "m/s"
            },
            dust: {
                level: "high",
                visibility: "8 km"
            }
        }
    },
    {
        id: 4,
        name: "القطب الشمالي",
        nameEn: "North Pole",
        lat: 85.0,
        lng: 0.0,
        type: "polar",
        description: "المنطقة القطبية الشمالية للمريخ",
        data: {
            temperature: {
                current: -140,
                min: -180,
                max: -100,
                unit: "°C"
            },
            radiation: {
                current: 0.45,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 200,
                unit: "Pa",
                composition: {
                    co2: 95.32,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 5.8,
                direction: "N",
                unit: "m/s"
            },
            dust: {
                level: "very low",
                visibility: "100 km"
            }
        }
    },
    {
        id: 5,
        name: "سهل إيليسوم",
        nameEn: "Elysium Planitia",
        lat: 2.0,
        lng: 155.0,
        type: "plain",
        description: "موقع هبوط مركبة إنسايت",
        data: {
            temperature: {
                current: -60,
                min: -85,
                max: -25,
                unit: "°C"
            },
            radiation: {
                current: 0.68,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 650,
                unit: "Pa",
                composition: {
                    co2: 95.32,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 4.2,
                direction: "SW",
                unit: "m/s"
            },
            dust: {
                level: "moderate",
                visibility: "12 km"
            }
        }
    },
    {
        id: 6,
        name: "فوهة غيل",
        nameEn: "Gale Crater",
        lat: -4.5,
        lng: 137.4,
        type: "crater",
        description: "موقع هبوط مركبة كيوريوسيتي",
        elevation: -4.5,
        mission: "Curiosity Rover",
        data: {
            temperature: {
                current: -55,
                min: -80,
                max: -20,
                unit: "°C"
            },
            radiation: {
                current: 0.71,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 700,
                unit: "Pa",
                composition: {
                    co2: 95.32,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 3.8,
                direction: "NE",
                unit: "m/s"
            },
            dust: {
                level: "moderate",
                visibility: "18 km"
            },
            humidity: {
                current: 0.05,
                unit: "%"
            },
            uvIndex: {
                current: 9.2,
                unit: "index"
            }
        }
    },
    {
        id: 7,
        name: "القطب الجنوبي",
        nameEn: "South Pole",
        lat: -85.0,
        lng: 180.0,
        type: "polar",
        description: "المنطقة القطبية الجنوبية للمريخ",
        elevation: 1.5,
        mission: "Mars Reconnaissance Orbiter",
        data: {
            temperature: {
                current: -130,
                min: -160,
                max: -100,
                unit: "°C"
            },
            radiation: {
                current: 0.42,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 180,
                unit: "Pa",
                composition: {
                    co2: 95.32,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 6.2,
                direction: "S",
                unit: "m/s"
            },
            dust: {
                level: "very low",
                visibility: "120 km"
            },
            humidity: {
                current: 0.02,
                unit: "%"
            },
            uvIndex: {
                current: 6.8,
                unit: "index"
            }
        }
    },
    {
        id: 8,
        name: "فوهة هيلاس",
        nameEn: "Hellas Planitia",
        lat: -42.7,
        lng: 70.0,
        type: "basin",
        description: "أكبر فوهة تأثير على المريخ",
        elevation: -7.2,
        mission: "Mars Express",
        data: {
            temperature: {
                current: -50,
                min: -75,
                max: -15,
                unit: "°C"
            },
            radiation: {
                current: 0.58,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 850,
                unit: "Pa",
                composition: {
                    co2: 95.32,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 2.8,
                direction: "SW",
                unit: "m/s"
            },
            dust: {
                level: "high",
                visibility: "6 km"
            },
            humidity: {
                current: 0.08,
                unit: "%"
            },
            uvIndex: {
                current: 7.5,
                unit: "index"
            }
        }
    },
    {
        id: 9,
        name: "جبل أرسيا",
        nameEn: "Arsia Mons",
        lat: -8.4,
        lng: 238.9,
        type: "volcano",
        description: "أحد البراكين الثلاثة في منطقة ثارسيس",
        elevation: 19.0,
        mission: "Mars Global Surveyor",
        data: {
            temperature: {
                current: -95,
                min: -125,
                max: -65,
                unit: "°C"
            },
            radiation: {
                current: 0.78,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 45,
                unit: "Pa",
                composition: {
                    co2: 95.32,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 7.1,
                direction: "W",
                unit: "m/s"
            },
            dust: {
                level: "low",
                visibility: "45 km"
            },
            humidity: {
                current: 0.015,
                unit: "%"
            },
            uvIndex: {
                current: 11.2,
                unit: "index"
            }
        }
    },
    {
        id: 10,
        name: "سهل أرسيديا",
        nameEn: "Arcadia Planitia",
        lat: 46.7,
        lng: 192.0,
        type: "plain",
        description: "سهل واسع في نصف الكرة الشمالي",
        elevation: -1.8,
        mission: "Mars Odyssey",
        data: {
            temperature: {
                current: -70,
                min: -95,
                max: -35,
                unit: "°C"
            },
            radiation: {
                current: 0.69,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 580,
                unit: "Pa",
                composition: {
                    co2: 95.32,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 4.5,
                direction: "N",
                unit: "m/s"
            },
            dust: {
                level: "moderate",
                visibility: "20 km"
            },
            humidity: {
                current: 0.04,
                unit: "%"
            },
            uvIndex: {
                current: 8.8,
                unit: "index"
            }
        }
    },
    {
        id: 11,
        name: "فوهة إنديفور",
        nameEn: "Endeavour Crater",
        lat: -2.28,
        lng: 354.77,
        type: "crater",
        description: "موقع استكشاف مركبة أوبورتيونيتي",
        elevation: -1.4,
        mission: "Opportunity Rover",
        data: {
            temperature: {
                current: -60,
                min: -85,
                max: -25,
                unit: "°C"
            },
            radiation: {
                current: 0.66,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 720,
                unit: "Pa",
                composition: {
                    co2: 95.32,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 3.5,
                direction: "SE",
                unit: "m/s"
            },
            dust: {
                level: "moderate",
                visibility: "16 km"
            },
            humidity: {
                current: 0.06,
                unit: "%"
            },
            uvIndex: {
                current: 9.0,
                unit: "index"
            }
        }
    },
    {
        id: 12,
        name: "جبل بافونيس",
        nameEn: "Pavonis Mons",
        lat: 0.8,
        lng: 247.0,
        type: "volcano",
        description: "البركان الأوسط في منطقة ثارسيس",
        elevation: 14.0,
        mission: "Mars Global Surveyor",
        data: {
            temperature: {
                current: -85,
                min: -115,
                max: -55,
                unit: "°C"
            },
            radiation: {
                current: 0.82,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 55,
                unit: "Pa",
                composition: {
                    co2: 95.32,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 6.8,
                direction: "E",
                unit: "m/s"
            },
            dust: {
                level: "low",
                visibility: "40 km"
            },
            humidity: {
                current: 0.02,
                unit: "%"
            },
            uvIndex: {
                current: 10.8,
                unit: "index"
            }
        }
    }
];

// Time series data for charts (last 30 days)
const timeSeriesData = {
    temperature: generateTimeSeriesData(-60, -80, -40, 30),
    radiation: generateTimeSeriesData(0.65, 0.4, 0.9, 30),
    pressure: generateTimeSeriesData(650, 500, 800, 30),
    windSpeed: generateTimeSeriesData(4.0, 1.0, 8.0, 30)
};

// Function to generate random time series data
function generateTimeSeriesData(baseValue, min, max, days) {
    const data = [];
    const labels = [];
    const today = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        
        // Add random variation to data
        const variation = (Math.random() - 0.5) * (max - min) * 0.3;
        const value = Math.max(min, Math.min(max, baseValue + variation));
        
        data.push(parseFloat(value.toFixed(2)));
        labels.push(date.toLocaleDateString('en-US'));
    }
    
    return { data, labels };
}

// Function to get data for a specific location
function getLocationData(locationId) {
    return marsLocations.find(location => location.id === locationId);
}

// Function to get all locations
function getAllLocations() {
    return marsLocations;
}

// Function to get time series data
function getTimeSeriesData() {
    return timeSeriesData;
}

// Function to update data (simulate auto update)
function updateLocationData(locationId) {
    const location = getLocationData(locationId);
    if (!location) return null;
    
    // Add random variation to current data
    const updatedData = { ...location.data };
    
    // Update temperature
    const tempVariation = (Math.random() - 0.5) * 10;
    updatedData.temperature.current = Math.max(
        location.data.temperature.min,
        Math.min(
            location.data.temperature.max,
            location.data.temperature.current + tempVariation
        )
    );
    
    // Update radiation
    const radVariation = (Math.random() - 0.5) * 0.1;
    updatedData.radiation.current = Math.max(0.2, 
        Math.min(1.0, location.data.radiation.current + radVariation)
    );
    
    // Update wind speed
    const windVariation = (Math.random() - 0.5) * 2;
    updatedData.wind.speed = Math.max(0.5, 
        Math.min(15, location.data.wind.speed + windVariation)
    );
    
    return {
        ...location,
        data: updatedData,
        lastUpdated: new Date().toISOString()
    };
}

// Function to get color based on temperature
function getTemperatureColor(temperature) {
    if (temperature < -100) return '#4a90e2'; // Very cold blue
    if (temperature < -60) return '#2ed573'; // Cold green
    if (temperature < -30) return '#f7931e'; // Moderate orange
    return '#ff4757'; // Warm red
}

// Function to get color based on radiation level
function getRadiationColor(radiation) {
    if (radiation < 0.5) return '#2ed573'; // Low green
    if (radiation < 0.7) return '#f7931e'; // Medium orange
    return '#ff4757'; // High red
}

// Function to get color based on humidity level
function getHumidityColor(humidity) {
    if (humidity < 0.02) return '#ff4757'; // Very dry red
    if (humidity < 0.05) return '#f7931e'; // Dry orange
    if (humidity < 0.08) return '#2ed573'; // Moderate green
    return '#4a90e2'; // Humid blue
}

// Function to get color based on UV index
function getUVIndexColor(uvIndex) {
    if (uvIndex < 3) return '#2ed573'; // Low green
    if (uvIndex < 6) return '#f7931e'; // Medium orange
    if (uvIndex < 8) return '#ff6b35'; // High orange-red
    if (uvIndex < 11) return '#ff4757'; // Very high red
    return '#8b0000'; // Dangerous dark red
}

// Function to get color based on elevation
function getElevationColor(elevation) {
    if (elevation < -5) return '#1e3a8a'; // Very low dark blue
    if (elevation < 0) return '#3b82f6'; // Low blue
    if (elevation < 5) return '#10b981'; // Medium green
    if (elevation < 10) return '#f59e0b'; // High orange
    if (elevation < 15) return '#ef4444'; // Very high red
    return '#7c2d12'; // Extreme dark brown
}

// Function to get weather description
function getWeatherDescription(temperature, windSpeed, dustLevel) {
    let description = "";
    
    if (temperature < -100) description += "Extremely cold";
    else if (temperature < -60) description += "Very cold";
    else if (temperature < -30) description += "Cold";
    else description += "Relatively warm";
    
    if (windSpeed > 6) description += ", strong winds";
    else if (windSpeed > 3) description += ", moderate winds";
    else description += ", light winds";
    
    if (dustLevel === "high") description += ", dust storms";
    else if (dustLevel === "moderate") description += ", moderate dust";
    
    return description;
}

// Export data for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        marsLocations,
        timeSeriesData,
        getLocationData,
        getAllLocations,
        getTimeSeriesData,
        updateLocationData,
        getTemperatureColor,
        getRadiationColor,
        getHumidityColor,
        getUVIndexColor,
        getElevationColor,
        getWeatherDescription
    };
}
