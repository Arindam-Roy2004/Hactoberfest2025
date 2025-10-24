const apiKey = "YOUR_API_KEY"; // Replace with your actual API key
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
  if (!city.trim()) {
    showError("Please enter a city name");
    return;
  }

  showLoading();
  
  try {
    const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);
    
    if (response.status === 404) {
      showError("City not found. Please check the spelling and try again.");
    } else if (!response.ok) {
      showError("Unable to fetch weather data. Please try again later.");
    } else {
      const data = await response.json();
      displayWeather(data);
    }
  } catch (error) {
    showError("Network error. Please check your internet connection and try again.");
  } finally {
    hideLoading();
  }
}

function showLoading() {
  document.querySelector(".loading").style.display = "block";
  document.querySelector(".weather").style.display = "none";
  document.querySelector(".error").style.display = "none";
}

function hideLoading() {
  document.querySelector(".loading").style.display = "none";
}

function showError(message) {
  document.querySelector(".error").innerHTML = message;
  document.querySelector(".error").style.display = "block";
  document.querySelector(".weather").style.display = "none";
}

function displayWeather(data) {
  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
  document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
  document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

  const weatherIcon = document.querySelector(".weather-icon");
  if (data.weather[0].main === "Clouds") {
    weatherIcon.src = "images/clouds.png";
  } else if (data.weather[0].main === "Clear") {
    weatherIcon.src = "images/clear.png";
  } else if (data.weather[0].main === "Rain") {
    weatherIcon.src = "images/rain.png";
  } else if (data.weather[0].main === "Drizzle") {
    weatherIcon.src = "images/drizzle.png";
  } else if (data.weather[0].main === "Mist") {
    weatherIcon.src = "images/mist.png";
  } else if (data.weather[0].main === "Snow") {
    weatherIcon.src = "images/snow.png";
  }

  document.querySelector(".weather").style.display = "block";
  document.querySelector(".error").style.display = "none";
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});

// Add Enter key support for search box
searchBox.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    checkWeather(searchBox.value);
  }
});
