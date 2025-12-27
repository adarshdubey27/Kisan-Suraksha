const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/test", require("./routes/test.routes"));
app.use("/api/disease", require("./routes/disease.routes"));
app.use("/api/mandi", require("./routes/mandi.routes"));
app.use("/api/weather", require("./routes/weather.routes"));
app.use("/api/schemes", require("./routes/schemes.routes"));
// Add this line with your other routes
app.use("/api/profile", require("./routes/profile.routes"));




module.exports = app;
