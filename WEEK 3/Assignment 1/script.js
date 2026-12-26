const getWeather = async () => {
    const city = document.getElementById("city").value.trim();
    const message = document.getElementById("message");

    if (city === "") {
        message.textContent = "Please enter a city name.";
        return;
    }

    const url = `/api/weather?city=${encodeURIComponent(city)}`;

    try {
        message.textContent = "Loading...";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").textContent = data.name;
        document.getElementById("temperature").textContent =
            `${Math.round(data.main.temp)}°C`;

        document.getElementById("condition").textContent =
            data.weather[0].description;

        document.getElementById("humidity").textContent =
            `${data.main.humidity}%`;

        message.textContent = "";

    } catch (error) {
        message.textContent = "City not found or API error.";
    }
};

document.getElementById("search-button").addEventListener("click", getWeather);
