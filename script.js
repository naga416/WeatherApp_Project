document.addEventListener('DOMContentLoaded', () => {

  const cityInput = document.getElementById("city-input");
  const getWeatherButton = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const temperatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");
  const appTitle = document.getElementById("app-title");

  const API_KEY = "26d3392130f554b88a7b11d1bf9ff84b"; // Replace with your key if needed

  getWeatherButton.addEventListener('click', async () => {
    const city = cityInput.value.trim();
    if (city === "") {
      alert("Please enter a city name.");
      return;
    }

    try {
      const weatherData = await fetchWeatherData(city);
      displayWeatherData(weatherData);
    } catch (error) {
      showError();
    }
  });

  async function fetchWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();
    return data;
  }

  function displayWeatherData(data) {
    const { name, main, weather } = data;
    const weatherMain = weather[0].main.toLowerCase(); // e.g., "clouds", "clear", "rain"

    cityNameDisplay.textContent = name.toUpperCase();
    temperatureDisplay.textContent = `Temperature : ${main.temp}°C`;
    descriptionDisplay.textContent = `Weather : ${weather[0].description}`;
    // appTitle.textContent = name.toUpperCase();

    setBackground(weatherMain);

    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  }

  function setBackground(condition) {
    const app = document.getElementById("app");
    app.className = ""; // Clear all classes

    if (condition.includes("cloud")) {
      app.classList.add("cloudy-bg");
    } else if (condition.includes("rain")) {
      app.classList.add("rainy-bg");
    } else if (condition.includes("clear") || condition.includes("sun")) {
      app.classList.add("sunny-bg");
    } else {
      app.classList.add("default-bg");
    }
  }

  function showError() {
    errorMessage.classList.remove('hidden');
    weatherInfo.classList.add('hidden');
    appTitle.textContent = "Weather App";
    document.getElementById("app").className = "default-bg";
  }

});
