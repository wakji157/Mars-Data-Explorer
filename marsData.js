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
        description: "موقع هبوط مركبة بيرسيفيرانس - دلتا نهرية قديمة",
        elevation: -2.7,
        mission: "Perseverance Rover",
        data: {
            temperature: {
                current: -67,
                min: -92,
                max: -18,
                unit: "°C"
            },
            radiation: {
                current: 0.66,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 615,
                unit: "Pa",
                composition: {
                    co2: 95.3,
                    n2: 2.8,
                    ar: 1.5,
                    o2: 0.12,
                    co: 0.09
                }
            },
            wind: {
                speed: 3.5,
                direction: "WNW",
                unit: "m/s"
            },
            dust: {
                level: "moderate",
                visibility: "13 km"
            },
            humidity: {
                current: 0.04,
                unit: "%"
            },
            uvIndex: {
                current: 8.7,
                unit: "index"
            },
            bacteriaDensity: {
                current: 95,
                unit: "CFU/m³"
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
        description: "أعلى جبل بركاني في النظام الشمسي",
        elevation: 22.1,
        mission: "Mars Global Surveyor",
        data: {
            temperature: {
                current: -118,
                min: -148,
                max: -78,
                unit: "°C"
            },
            radiation: {
                current: 0.87,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 32,
                unit: "Pa",
                composition: {
                    co2: 95.4,
                    n2: 2.6,
                    ar: 1.7,
                    o2: 0.14,
                    co: 0.07
                }
            },
            wind: {
                speed: 8.9,
                direction: "ENE",
                unit: "m/s"
            },
            dust: {
                level: "low",
                visibility: "48 km"
            },
            humidity: {
                current: 0.012,
                unit: "%"
            },
            uvIndex: {
                current: 12.3,
                unit: "index"
            },
            bacteriaDensity: {
                current: 98,
                unit: "CFU/m³"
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
        description: "أكبر وادي عميق في النظام الشمسي",
        data: {
            temperature: {
                current: -47,
                min: -72,
                max: -12,
                unit: "°C"
            },
            radiation: {
                current: 0.74,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 805,
                unit: "Pa",
                composition: {
                    co2: 95.2,
                    n2: 2.8,
                    ar: 1.5,
                    o2: 0.14,
                    co: 0.09
                }
            },
            wind: {
                speed: 2.3,
                direction: "SSW",
                unit: "m/s"
            },
            dust: {
                level: "high",
                visibility: "7 km"
            },
            bacteriaDensity: {
                current: 102,
                unit: "CFU/m³"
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
        description: "المنطقة القطبية الشمالية الجليدية للمريخ",
        data: {
            temperature: {
                current: -142,
                min: -182,
                max: -98,
                unit: "°C"
            },
            radiation: {
                current: 0.47,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 205,
                unit: "Pa",
                composition: {
                    co2: 95.5,
                    n2: 2.6,
                    ar: 1.7,
                    o2: 0.12,
                    co: 0.07
                }
            },
            wind: {
                speed: 6.0,
                direction: "NNW",
                unit: "m/s"
            },
            dust: {
                level: "very low",
                visibility: "98 km"
            },
            bacteriaDensity: {
                current: 97,
                unit: "CFU/m³"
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
        description: "موقع هبوط مركبة إنسايت - سهل بركاني",
        data: {
            temperature: {
                current: -62,
                min: -87,
                max: -23,
                unit: "°C"
            },
            radiation: {
                current: 0.7,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 655,
                unit: "Pa",
                composition: {
                    co2: 95.3,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 4.5,
                direction: "WSW",
                unit: "m/s"
            },
            dust: {
                level: "moderate",
                visibility: "11 km"
            },
            bacteriaDensity: {
                current: 99,
                unit: "CFU/m³"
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
        description: "موقع هبوط مركبة كيوريوسيتي - جبل شارب",
        elevation: -4.7,
        mission: "Curiosity Rover",
        data: {
            temperature: {
                current: -57,
                min: -82,
                max: -18,
                unit: "°C"
            },
            radiation: {
                current: 0.73,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 705,
                unit: "Pa",
                composition: {
                    co2: 95.4,
                    n2: 2.6,
                    ar: 1.7,
                    o2: 0.12,
                    co: 0.09
                }
            },
            wind: {
                speed: 4.0,
                direction: "ENE",
                unit: "m/s"
            },
            dust: {
                level: "moderate",
                visibility: "17 km"
            },
            humidity: {
                current: 0.06,
                unit: "%"
            },
            uvIndex: {
                current: 9.4,
                unit: "index"
            },
            bacteriaDensity: {
                current: 101,
                unit: "CFU/m³"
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
        description: "المنطقة القطبية الجنوبية الجليدية للمريخ",
        elevation: 1.7,
        mission: "Mars Reconnaissance Orbiter",
        data: {
            temperature: {
                current: -128,
                min: -158,
                max: -98,
                unit: "°C"
            },
            radiation: {
                current: 0.44,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 185,
                unit: "Pa",
                composition: {
                    co2: 95.2,
                    n2: 2.8,
                    ar: 1.5,
                    o2: 0.14,
                    co: 0.09
                }
            },
            wind: {
                speed: 6.5,
                direction: "SSW",
                unit: "m/s"
            },
            dust: {
                level: "very low",
                visibility: "118 km"
            },
            humidity: {
                current: 0.025,
                unit: "%"
            },
            uvIndex: {
                current: 7.0,
                unit: "index"
            },
            bacteriaDensity: {
                current: 96,
                unit: "CFU/m³"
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
        description: "أكبر فوهة تصادمية على سطح المريخ",
        elevation: -7.3,
        mission: "Mars Express",
        data: {
            temperature: {
                current: -52,
                min: -77,
                max: -13,
                unit: "°C"
            },
            radiation: {
                current: 0.6,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 860,
                unit: "Pa",
                composition: {
                    co2: 95.3,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 3.0,
                direction: "WSW",
                unit: "m/s"
            },
            dust: {
                level: "high",
                visibility: "5 km"
            },
            humidity: {
                current: 0.09,
                unit: "%"
            },
            uvIndex: {
                current: 7.7,
                unit: "index"
            },
            bacteriaDensity: {
                current: 103,
                unit: "CFU/m³"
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
        elevation: 19.2,
        mission: "Mars Global Surveyor",
        data: {
            temperature: {
                current: -97,
                min: -127,
                max: -63,
                unit: "°C"
            },
            radiation: {
                current: 0.8,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 47,
                unit: "Pa",
                composition: {
                    co2: 95.4,
                    n2: 2.6,
                    ar: 1.7,
                    o2: 0.14,
                    co: 0.07
                }
            },
            wind: {
                speed: 7.4,
                direction: "WNW",
                unit: "m/s"
            },
            dust: {
                level: "low",
                visibility: "43 km"
            },
            humidity: {
                current: 0.017,
                unit: "%"
            },
            uvIndex: {
                current: 11.5,
                unit: "index"
            },
            bacteriaDensity: {
                current: 99,
                unit: "CFU/m³"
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
        description: "سهل واسع في نصف الكرة الشمالي للمريخ",
        elevation: -1.9,
        mission: "Mars Odyssey",
        data: {
            temperature: {
                current: -72,
                min: -97,
                max: -33,
                unit: "°C"
            },
            radiation: {
                current: 0.71,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 585,
                unit: "Pa",
                composition: {
                    co2: 95.2,
                    n2: 2.8,
                    ar: 1.5,
                    o2: 0.14,
                    co: 0.09
                }
            },
            wind: {
                speed: 4.7,
                direction: "NNE",
                unit: "m/s"
            },
            dust: {
                level: "moderate",
                visibility: "19 km"
            },
            humidity: {
                current: 0.045,
                unit: "%"
            },
            uvIndex: {
                current: 9.0,
                unit: "index"
            },
            bacteriaDensity: {
                current: 98,
                unit: "CFU/m³"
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
        description: "موقع استكشاف مركبة أوبورتيونيتي - حافة الفوهة",
        elevation: -1.5,
        mission: "Opportunity Rover",
        data: {
            temperature: {
                current: -62,
                min: -87,
                max: -23,
                unit: "°C"
            },
            radiation: {
                current: 0.68,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 725,
                unit: "Pa",
                composition: {
                    co2: 95.3,
                    n2: 2.7,
                    ar: 1.6,
                    o2: 0.13,
                    co: 0.08
                }
            },
            wind: {
                speed: 3.7,
                direction: "ESE",
                unit: "m/s"
            },
            dust: {
                level: "moderate",
                visibility: "15 km"
            },
            humidity: {
                current: 0.065,
                unit: "%"
            },
            uvIndex: {
                current: 9.3,
                unit: "index"
            },
            bacteriaDensity: {
                current: 100,
                unit: "CFU/m³"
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
        description: "البركان الأوسط في منطقة ثارسيس - قمة عالية",
        elevation: 14.2,
        mission: "Mars Global Surveyor",
        data: {
            temperature: {
                current: -87,
                min: -117,
                max: -53,
                unit: "°C"
            },
            radiation: {
                current: 0.84,
                unit: "mGy/day"
            },
            atmosphere: {
                pressure: 57,
                unit: "Pa",
                composition: {
                    co2: 95.2,
                    n2: 2.8,
                    ar: 1.5,
                    o2: 0.14,
                    co: 0.09
                }
            },
            wind: {
                speed: 7.0,
                direction: "ESE",
                unit: "m/s"
            },
            dust: {
                level: "low",
                visibility: "39 km"
            },
            humidity: {
                current: 0.022,
                unit: "%"
            },
            uvIndex: {
                current: 11.0,
                unit: "index"
            },
            bacteriaDensity: {
                current: 97,
                unit: "CFU/m³"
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
