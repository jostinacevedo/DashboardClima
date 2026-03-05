import { getCoordinates, getWeather } from "./service.js";
import { showWeather, showError, clearUI } from "./ui.js";

const form = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const city = cityInput.value.trim();

    if (!city) return;

    clearUI();

    try {
        const location = await getCoordinates(city);

        if (!location) {
            showError("Ciudad no encontrada.");
            return;
        }

        const weather = await getWeather(location.latitude, location.longitude);

        showWeather(location.name, weather);

    } catch (error) {
        showError("Ocurrió un error al consultar la API.");
        console.error(error);
    }
});