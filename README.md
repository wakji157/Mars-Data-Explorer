# Mars Data Explorer

An interactive website that displays environmental data for Mars, similar to the CyFi Explorer tool. It allows users to explore information such as temperature, radiation, and other environmental conditions on the Martian surface.

## Main Features

### 🗺️ Interactive Mars Map
- View various locations on Mars with zoom in/out capability
- Colored markers indicate different levels of environmental data
- Pop-up window shows detailed information when clicking any location

### 📊 Environmental Data Display
- **Temperature**: Shows current, minimum, and maximum temperatures
- **Radiation Levels**: Monitor cosmic radiation on the Martian surface
- **Atmosphere**: Information about pressure and gas composition
- **Wind**: Wind speed and direction
- **Dust**: Dust levels and visibility

### 📈 Time Series Charts
- View data over the last 30 days
- Interactive charts using Chart.js
- Ability to compare different variables

### 💾 Data Export
- Export data as CSV (with Arabic support)
- Export data as JSON
- Download data for the selected location

### 🔄 Auto Update
- Data updates every 30 seconds
- Simulates live data from Mars
- Instant chart updates

## Supported Locations

1. **Jezero Crater** - Perseverance rover landing site
2. **Olympus Mons** - Highest mountain in the solar system
3. **Valles Marineris** - Largest canyon in the solar system
4. **North Pole** - Martian polar region
5. **Elysium Planitia** - InSight lander site
6. **Gale Crater** - Curiosity rover landing site

## Technologies Used

### Frontend
- **HTML5** - Page structure
- **CSS3** - Styling and animation
- **JavaScript (ES6+)** - Interactive functionality
- **Leaflet.js** - Interactive maps
- **Chart.js** - Data visualization

### Data
- Realistic simulated Mars data
- Time variation simulation
- Supports both Arabic and English

## How to Use

1. **Open the site**: Open `index.html` in your web browser
2. **Explore the map**: Click any location on the map to view its data
3. **Change data type**: Use the dropdown menu to change the displayed data type
4. **View charts**: Time series data will appear automatically
5. **Export data**: Click the "Export Data" button to save the data

## Files

- `index.html` - Main page
- `styles.css` - Stylesheet
- `script.js` - Main functionality
- `marsData.js` - Simulated Mars data
- `README.md` - This file

## Requirements

- Modern web browser supporting JavaScript ES6+
- Internet connection to load external libraries

## Future Features

- [ ] Integration with real Mars data APIs
- [ ] Add more locations
- [ ] Improve map accuracy
- [ ] Add alerts for hazardous environmental conditions
- [ ] Support more export formats
- [ ] Light/Dark mode

## Contribution

Contributions are welcome! Please open an issue or pull request for suggestions and improvements.

## License

This project is open source and available for educational and research use.

---

**Note**: The data used in this site is simulated for demonstration purposes. For real data, please refer to official NASA sources.
