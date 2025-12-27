const axios = require("axios");

let cache = {
  data: null,
  time: 0
};

exports.getMandiRates = async (crop) => {
  const now = Date.now();

  // cache valid for 10 minutes
  if (cache.data && now - cache.time < 10 * 60 * 1000) {
    return cache.data;
  }

  const url =
    "https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070";

  const response = await axios.get(url, {
    params: {
      "api-key": process.env.DATA_GOV_API_KEY,
      format: "json",
      limit: 10,
      "filters[commodity]": crop
    }
  });

  cache = {
    data: response.data.records,
    time: now
  };

  return cache.data;
};
