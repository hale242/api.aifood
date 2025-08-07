const { dbConn, resLimit } = require("../middleware");
const BranchsController = require("../controllers/branchs.controller");

module.exports = function (app) {
  app.use(function (req, res, next) {
    res.header("Access-Control-Allow-Headers", "x-access-token, Origin, Content-Type, Accept");
    next();
  });

  app.get("/branchs/get_branchs_list", [dbConn.dbConnect, resLimit.Sec10], BranchsController.getBranchs);

  app.post("/branchs/add", [dbConn.dbConnect, resLimit.Sec10], BranchsController.add);
  app.post("/branchs/edit", [dbConn.dbConnect, resLimit.Sec10], BranchsController.edit);
  app.get("/branchs/:branch_id", [dbConn.dbConnect, resLimit.Sec10], BranchsController.view);
  app.post("/branchs/delete/:branch_id", [dbConn.dbConnect, resLimit.Sec10], BranchsController.delete);
};
