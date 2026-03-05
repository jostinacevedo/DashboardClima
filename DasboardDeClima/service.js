const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

export async function getCoordinates(city) {
    try {
        const response = await fetch(`${GEO_URL}?name=${city}&count=1&language=es&format=json`);

        if (!response.ok) throw new Error("Error al consultar geocodificación");

        const data = await response.json();

        if (!data.results || data.results.length === 0) {
            return null;
        }

        return data.results[0];

    } catch (error) {
        throw error;
    }
}

export async function getWeather(lat, lon) {
    try {
        const response = await fetch(
            `${WEATHER_URL}?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`
        );

        if (!response.ok) throw new Error("Error al consultar clima");

        const data = await response.json();

        return data.current_weather;

    } catch (error) {
        throw error;
    }
}