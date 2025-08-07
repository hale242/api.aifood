const { dbConn, resLimit } = require("../middleware");
const authController = require("../controllers/auth.controller");

module.exports = function (app) {
  app.use(function (req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });

  app.post(
    "/auth/login",
    [dbConn.dbConnect, resLimit.Sec1010],
    authController.auth_login
  );

  app.post(
    "/auth/verify_shop",
    [dbConn.dbConnect, resLimit.Sec1010],
    authController.verify_shop
  );




  // app.post("/api/genkey_client", authController.genkey_client);

  // app.post(
  //   "/forgotpassword/",
  //   [dbConn.dbConnect],
  //   authController.forgot_password
  // );
  // app.post("/api/startProcess", [resLimit.Sec3], authController.startProcess);
  // app.post("/api/checkPort", [resLimit.Minut1], authController.checkPort);
  // app.post(
  //   "/api/restartDomain",
  //   [resLimit.Minut1],
  //   authController.restartDomain
  // );
};
