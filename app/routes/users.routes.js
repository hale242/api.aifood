const { dbConn, resLimit } = require("../middleware");
const UserController = require("../controllers/users.controller");
module.exports = function (app) {
  app.use(function (req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });

  app.post(
    "/users/add_user",
    [dbConn.dbConnect, resLimit.Sec10],
    UserController.addUser
  );

  app.post(
    "/users/update_user/:id",
    [dbConn.dbConnect, resLimit.Sec10],
    UserController.updateUser
  );

  app.post(
    "/users/update_status_user/:id",
    [dbConn.dbConnect, resLimit.Sec10],
    UserController.updateStatusUser
  );

  app.post(
    "/users/delete_user/:id",
    [dbConn.dbConnect, resLimit.Sec10],
    UserController.deleteUser
  );

  app.get(
    "/users/get_users_list",
    [dbConn.dbConnect, resLimit.Sec10],
    UserController.getUsers
  );

  app.get(
    "/users/:id/",
    [dbConn.dbConnect, resLimit.Sec10],
    UserController.getUserById
  );
};



