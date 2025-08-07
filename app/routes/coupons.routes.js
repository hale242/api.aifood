const { dbConn, resLimit } = require("../middleware");
const CouponsController = require("../controllers/coupons.controller");

module.exports = function (app) {
  app.use(function (req, res, next) {
    res.header("Access-Control-Allow-Headers", "x-access-token, Origin, Content-Type, Accept");
    next();
  });

  app.get("/coupons/list", [dbConn.dbConnect, resLimit.Sec10], CouponsController.getCoupons);

  app.post("/coupons/add", [dbConn.dbConnect, resLimit.Sec10], CouponsController.add);
  app.post("/coupons/edit", [dbConn.dbConnect, resLimit.Sec10], CouponsController.edit);
  app.get("/coupons/:coupon_id", [dbConn.dbConnect, resLimit.Sec10], CouponsController.view);
  app.post("/coupons/delete/:coupon_id", [dbConn.dbConnect, resLimit.Sec10], CouponsController.delete);
};
