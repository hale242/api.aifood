const { dbConn, resLimit } = require("../middleware");
const ModulesController = require("../controllers/modules.controller");

module.exports = function (app) { 
  app.use(function (req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });

  app.get(
    "/modules/get_modules_list",
    [dbConn.dbConnect, resLimit.Sec10],
    ModulesController.getModuleList
  );
 
};


