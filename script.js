
let API_KEY = "a46bfeafd56360fa5fadcc2ed75e72f6";

function getWeatherData(city) {
    const url = 'https://api.openweathermap.org/data/2.5/weather';
    const full_url = `${url}?q=${city}&appid=${API_KEY}&units=imperial`;
    return fetch(full_url)
        .then((response) => response.json());
}

function searchCity() {
    const city = document.getElementById("city-input").value;
    getWeatherData(city)
        .then((response) => {
            showWeatherData(response);
            console.log(response);
        })
        .catch((err) => {
            console.log(err);
        });
}

function showWeatherData(weatherData) {
    document.getElementById("city-name").innerText = weatherData.name || "Not found";
    document.getElementById("weather-type").innerText = weatherData.weather ? weatherData.weather[0].main : "N/A";
    document.getElementById("temp").innerText = weatherData.main ? weatherData.main.temp : "--";
    document.getElementById("min-temp").innerText = weatherData.main ? weatherData.main.temp_min : "--";
    document.getElementById("max-temp").innerText = weatherData.main ? weatherData.main.temp_max : "--";

const container = document.querySelector('.container');
    if (weatherData.weather && weatherData.weather[0].main) {
        switch (weatherData.weather[0].main.toLowerCase()) {
            case 'clear':
                container.style.background = '#f7d358'; // sunny yellow
                break;
            case 'clouds':
                container.style.background = '#b0c4de'; // light steel blue
                break;
            case 'rain':
                container.style.background = '#5f9ea0'; // cadet blue
                break;
            case 'thunderstorm':
                container.style.background = '#616161'; // gray
                break;
            case 'snow':
                container.style.background = '#fffafa'; // snow white
                break;
            default:
                container.style.background = '#ff8855'; // default orange
        }
    } else {
        container.style.background = '#ff8855'; // default orange
    }

}