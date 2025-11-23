const API_KEY = "57dc24ee138be7373bf8803e2613f624";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherData = document.getElementById("weatherData");
const loader = document.getElementById("loader");
const errorMsg = document.getElementById("error");
const historyList = document.getElementById("historyList");

searchBtn.addEventListener("click", getWeather);

function getWeather() {
  const city = cityInput.value.trim();
  if (!city) return;

  showLoader(true);
  errorMsg.classList.add("hidden");

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
    .then(res => {
      if (!res.ok) throw new Error("Invalid city name");
      return res.json();
    })
    .then(data => {
      displayWeather(data);
      saveToHistory(city);
      changeBackground(data.weather[0].main);
    })
    .catch(err => {
      errorMsg.textContent = err.message;
      errorMsg.classList.remove("hidden");
    })
    .finally(() => showLoader(false));
}

function displayWeather(data) {
  weatherData.classList.remove("hidden");
  weatherData.innerHTML = `
    <h2>${data.name}</h2>
    <p>Temperature: ${data.main.temp} °C</p>
    <p>Condition: ${data.weather[0].main}</p>
    <p>Humidity: ${data.main.humidity}%</p>
    <p>Wind: ${data.wind.speed} m/s</p>
  `;
}

function changeBackground(condition) {
  const backgrounds = {
    Clear: "#ffe680",
    Clouds: "#d3d3d3",
    Rain: "#9ec5e5",
    Thunderstorm: "#5c5c5c",
    Snow: "#f0f8ff"
  };
  document.body.style.background = backgrounds[condition] || "#f5f5f5";
}

function showLoader(show) {
  loader.classList.toggle("hidden", !show);
}

function saveToHistory(city) {
  let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];
  history = history.filter(item => item !== city);
  history.unshift(city);
  history = history.slice(0, 5); // only last 5
  localStorage.setItem("weatherHistory", JSON.stringify(history));
  renderHistory();
}

function renderHistory() {
  const history = JSON.parse(localStorage.getItem("weatherHistory")) || [];
  historyList.innerHTML = history.map(c => `<li>${c}</li>`).join("");
}

renderHistory();
