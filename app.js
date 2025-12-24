const apiKey = "80388404e7ce7edee82ada23b1e18593";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=imperial&q=";

const searchForm = document.getElementById("searchForm");
const searchBox = document.getElementById("query");
const weatherIcon = document.querySelector(".weather-icon");

searchForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const city = searchBox.value.trim();
    if (!city) return;

    checkWeather(city);
});

async function checkWeather(city) {
    try {
        const response = await fetch(
            apiUrl + encodeURIComponent(city) + `&appid=${apiKey}`
        );

        if (!response.ok) {
            showError();
            return;
        }

        const data = await response.json();
        updateUI(data);

    } catch (error) {
        showError();
    }
}

function updateUI(data) {
    document.querySelector(".city").textContent = data.name;
    document.querySelector(".temp").textContent =
        Math.round(data.main.temp) + "°f";
    document.querySelector(".humidity").textContent =
        data.main.humidity + "%";
    document.querySelector(".wind").textContent =
        Math.round(data.wind.speed) + " mph";

    const condition = data.weather[0].main;
    const iconMap = {
        Clouds: "clouds",
        Clear: "clear",
        Rain: "rain",
        Drizzle: "drizzle",
        Mist: "mist",
        Snow: "snow"
    };

    weatherIcon.src = `./icons/images/${iconMap[condition] || "clear"}.png`;

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
}

function showError() {
    document.querySelector(".weather").style.display = "none";
    document.querySelector(".error").style.display = "block";
}
