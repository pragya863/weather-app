const apiKey = "066ba611680f492f944160614261504";

const searchBar = document.querySelector(".search-bar");
const searchBtn = document.querySelector(".search-btn");
const weatherCard = document.querySelector(".weather");
const loadingText = document.querySelector(".loading");
const errorText = document.querySelector(".error-message");

const cityElement = document.querySelector(".city");
const tempElement = document.querySelector(".temp");
const iconElement = document.querySelector(".icon");
const descElement = document.querySelector(".description");
const humidityElement = document.querySelector(".humidity");
const windElement = document.querySelector(".wind");

async function fetchWeather(city) {
    loadingText.style.display = "block";
    weatherCard.style.display = "none";
    errorText.style.display = "none";

    try {
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        const name = data.location.name;
        const temp = data.current.temp_c;
        const humidity = data.current.humidity;
        const speed = data.current.wind_kph;
        const description = data.current.condition.text;
        const icon = data.current.condition.icon;

        cityElement.innerText = `Weather in ${name}`;
        tempElement.innerText = `${Math.round(temp)}°C`;
        iconElement.src = `https:${icon}`;
        descElement.innerText = description;
        humidityElement.innerText = `Humidity: ${humidity}%`;
        windElement.innerText = `Wind speed: ${speed} km/h`;

        loadingText.style.display = "none";
        weatherCard.style.display = "block";

        updateBackground(description);

    } catch (error) {
        loadingText.style.display = "none";
        errorText.innerText = "City not found or API issue";
        errorText.style.display = "block";
    }
}

function updateBackground(weatherType) {
    const body = document.body;
    const type = weatherType.toLowerCase();

    if (type.includes("sunny") || type.includes("clear")) {
        body.style.background = "linear-gradient(120deg, #f6d365 0%, #fda085 100%)";
    } else if (type.includes("cloud")) {
        body.style.background = "linear-gradient(120deg, #89f7fe 0%, #66a6ff 100%)";
    } else if (type.includes("rain")) {
        body.style.background = "linear-gradient(120deg, #4facfe 0%, #00f2fe 100%)";
    } else {
        body.style.background = "linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%)";
    }
}

searchBtn.addEventListener("click", () => {
    const city = searchBar.value.trim();
    if (city !== "") fetchWeather(city);
});

searchBar.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        const city = searchBar.value.trim();
        if (city !== "") fetchWeather(city);
    }
});

fetchWeather("Delhi");