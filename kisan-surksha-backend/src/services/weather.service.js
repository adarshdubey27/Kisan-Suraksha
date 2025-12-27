const axios = require("axios");

exports.getWeatherForecast = async (lat, lon) => {
  const url = "https://api.openweathermap.org/data/2.5/forecast";

  const response = await axios.get(url, {
    params: {
      lat,
      lon,
      units: "metric",
      appid: process.env.OPENWEATHER_API_KEY
    }
  });

  return response.data;
};
