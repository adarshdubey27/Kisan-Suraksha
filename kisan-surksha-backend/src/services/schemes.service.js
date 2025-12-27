const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../../data/schemes.json");

exports.getSchemes = (query) => {
  const raw = fs.readFileSync(filePath, "utf-8");
  let schemes = JSON.parse(raw);

  if (query) {
    const q = query.toLowerCase();
    schemes = schemes.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.tags.some(t => t.includes(q))
    );
  }

  return schemes;
};
