const express = require("express");
const bodyParser = require("body-parser");
const loginRoute = require("./routes/login");

const app = express();
app.use(bodyParser.json());

app.use("/login", loginRoute);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
