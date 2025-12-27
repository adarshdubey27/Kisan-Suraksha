const { getWeatherForecast } = require("../services/weather.service");

exports.fetchWeather = async (req, res) => {
  try {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({
        success: false,
        message: "Latitude and Longitude required"
      });
    }

    const data = await getWeatherForecast(lat, lon);

    // 🔔 Farmer-friendly alerts
    const alerts = [];
    const firstSlot = data.list[0];

    if (firstSlot.main.temp_max > 40) {
      alerts.push({
        type: "HEAT",
        message: "High temperature expected today. Protect crops."
      });
    }

    if (firstSlot.rain && firstSlot.rain["3h"] > 10) {
      alerts.push({
        type: "RAIN",
        message: "Heavy rain expected. Avoid irrigation."
      });
    }

    res.json({
      success: true,
      city: data.city.name,
      alerts,
      forecast: data.list.slice(0, 8) // next 24 hours
    });
  } catch (err) {
    console.error("Weather backend error:", err.message);
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};
