const { dbConn, resLimit } = require("../middleware");
const HomeController = require("../controllers/home.controller");
module.exports = function (app) {
  app.use(function (req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });

  app.post(
    "/getConfig",
    [dbConn.dbConnect, resLimit.Sec10],
    HomeController.getConfig
  );

  app.post(
    "/getActivity",
    [dbConn.dbConnect, resLimit.Sec10],
    HomeController.getActivity
  );

  app.post(
    "/getApiBaccarat",
    [dbConn.dbConnect, resLimit.Sec10],
    HomeController.getApiBaccarat
  );
};

// url= "game/:tagId" used req.params.tagId
// url= "game/?tagId=5" used req.query.tagId
