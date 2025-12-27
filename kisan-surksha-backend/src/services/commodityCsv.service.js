const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

const filePath = path.join(
  __dirname,
  "../../data/commodity_prices.csv"
);

const clean = (v) =>
  v ? v.toString().trim().toLowerCase() : "";

const parseNumber = (v) =>
  v && v !== "-" ? Number(v) : null;

exports.getCommodityData = (commodity) => {
  return new Promise((resolve, reject) => {
    const results = [];
    let lineCount = 0;

    fs.createReadStream(filePath)
      .on("data", (chunk) => {
        lineCount += chunk.toString().split("\n").length - 1;
      })
      .pipe(
        csv({
          skipLines: 2 // 🔥 THIS IS THE KEY FIX
        })
      )
      .on("data", (row) => {
        if (clean(row["Commodity"]) === clean(commodity)) {
          results.push({
            group: row["Commodity Group"],
            commodity: row["Commodity"],
            msp: parseNumber(
              row["MSP (Rs./Quintal) 2025-26"]
            ),
            prices: {
              "2025-12-24": parseNumber(row["Price on 24 Dec, 2025"]),
              "2025-12-23": parseNumber(row["Price on 23 Dec, 2025"]),
              "2025-12-22": parseNumber(row["Price on 22 Dec, 2025"])
            },
            arrivals: {
              "2025-12-24": parseNumber(row["Arrival on 24 Dec, 2025"]),
              "2025-12-23": parseNumber(row["Arrival on 23 Dec, 2025"]),
              "2025-12-22": parseNumber(row["Arrival on 22 Dec, 2025"])
            }
          });
        }
      })
      .on("end", () => resolve(results))
      .on("error", reject);
  });
};
