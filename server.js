const express = require("express");
const app = express();
app.use(express.static("public"));
// The server creates this data every time, so the site is dynamic
app.get("/api/time", (req, res) => {
res.json({ time: new Date().toString() });
});
// Cloud platforms give the port in process.env.PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
