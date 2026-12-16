
// Get HTML elements
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");

const cityElement = document.getElementById("city");
const temperatureElement = document.getElementById("temperature");
const conditionElement = document.getElementById("condition");
const humidityElement = document.getElementById("humidity");
const windElement = document.getElementById("wind");
const feelsLikeElement = document.getElementById("feels-like");


// Convert weather codes into readable descriptions
const weatherConditions = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing Rime Fog",
    51: "Light Drizzle",
    53: "Moderate Drizzle",
    55: "Dense Drizzle",
    61: "Slight Rain",
    63: "Moderate Rain",
    65: "Heavy Rain",
    71: "Slight Snow",
    73: "Moderate Snow",
    75: "Heavy Snow",
    80: "Rain Showers",
    81: "Moderate Rain Showers",
    82: "Violent Rain Showers",
    95: "Thunderstorm",
    96: "Thunderstorm with Hail",
    99: "Thunderstorm with Heavy Hail"
};


// Function to get weather for a city
async function getWeather(cityName) {

    try {

        // Show loading message
        searchButton.disabled = true;
        searchButton.textContent = "Searching...";
        conditionElement.textContent = "Fetching weather...";


        // STEP 1: Get city coordinates

        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Geocoding service unavailable");
        }

        const geoData = await geoResponse.json();

        // Check whether city exists
        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please try another city.");
        }

        // Extract location information
        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;


        // STEP 2: Get weather information

        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Weather service unavailable");
        }

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;


        // STEP 3: Convert weather code into description

        const condition =
            weatherConditions[current.weather_code] || "Unknown";


        // STEP 4: Update the website

        cityElement.textContent =
            `${location.name}, ${location.country}`;

        temperatureElement.textContent =
            `${current.temperature_2m}°C`;

        conditionElement.textContent =
            condition;

        humidityElement.textContent =
            `Humidity: ${current.relative_humidity_2m}%`;

        windElement.textContent =
            `Wind Speed: ${current.wind_speed_10m} km/h`;

        feelsLikeElement.textContent =
            `Feels Like: ${current.apparent_temperature}°C`;

    }

    catch (error) {

        console.error("Weather Error:", error);

        conditionElement.textContent = error.message;

        temperatureElement.textContent = "--";

        humidityElement.textContent = "Humidity: --";

        windElement.textContent = "Wind Speed: --";

        feelsLikeElement.textContent = "Feels Like: --";

    }

    finally {

        // Restore search button
        searchButton.disabled = false;
        searchButton.textContent = "Search";

    }

}


// STEP 5: Handle search button click

searchButton.addEventListener("click", () => {

    const cityName = cityInput.value.trim();

    if (cityName === "") {
        conditionElement.textContent = "Please enter a city name.";
        return;
    }

    getWeather(cityName);

});


// STEP 6: Allow searching by pressing Enter

cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        searchButton.click();
    }

});


// Load default city's weather
getWeather("Bhubaneswar");

// Feature branch: weather icons development
console.log("Weather icons feature is under development.");