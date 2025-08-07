const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const app = express();

global.globalPrefixDB = "_db";
app.use(cors());
// parse requests of content-type - application/json
app.use(bodyParser.json());
// parse requests of content-type - application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: true }));
// simple route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "/access_denied.html"));
});
app.set("view engine", "ejs");
require("./app/routes/auth.routes")(app);
require("./app/routes/user_groups.routes")(app);
require("./app/routes/users.routes")(app);
require("./app/routes/modules.routes")(app);
require("./app/routes/branchs.routes")(app);
require("./app/routes/customers.routes")(app);
require("./app/routes/coupons.routes")(app);
// set port, listen for requests
const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
  console.log(`Service is running on port ${PORT}.`);
});
