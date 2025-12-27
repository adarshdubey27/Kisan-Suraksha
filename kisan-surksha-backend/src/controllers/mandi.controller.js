const {
  getCommodityData
} = require("../services/commodityCsv.service");

exports.fetchCommodityPrices = async (req, res) => {
  try {
    const { commodity, range = "7d" } = req.query;

    if (!commodity) {
      return res.status(400).json({
        success: false,
        message: "Commodity is required"
      });
    }

    const data = await getCommodityData(commodity);
    if (data.length === 0) {
      return res.json({
        success: false,
        message: "Commodity not found"
      });
    }

    const record = data[0];

    // Filter data based on range
    let prices = record.prices;
    let arrivals = record.arrivals;
    
    // Get all dates and sort them
    let dates = Object.keys(prices).sort().reverse();
    
    // Filter based on range
    if (range === "1d") {
      // Only show 1 day
      dates = dates.slice(0, 1);
    } else if (range === "7d") {
      // Show last 7 days
      dates = dates.slice(0, Math.min(7, dates.length));
    } else if (range === "30d") {
      // Show last 30 days
      dates = dates.slice(0, Math.min(30, dates.length));
    }
    
    // Filter prices and arrivals based on selected dates
    const filteredPrices = {};
    const filteredArrivals = {};
    
    dates.forEach(date => {
      filteredPrices[date] = prices[date];
      filteredArrivals[date] = arrivals[date];
    });

    // Get latest and previous prices
    const latest = filteredPrices[dates[0]];
    const previous = filteredPrices[dates[1]] || latest;
    const msp = record.msp;

    // 🔔 ALERT LOGIC
    const alerts = [];

    if (msp && latest < msp) {
      alerts.push({
        type: "CRITICAL",
        message: "Market price is below MSP",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }

    if (latest && previous) {
      const dropPercent = ((previous - latest) / previous) * 100;

      if (dropPercent > 5) {
        alerts.push({
          type: "WARNING",
          message: `Price dropped by ${dropPercent.toFixed(2)}%`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
      }
    }

    res.json({
      success: true,
      commodity: record.commodity,
      group: record.group,
      msp,
      prices: filteredPrices,
      arrivals: filteredArrivals,
      insights: {
        above_msp: msp && latest > msp
      },
      alerts
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};