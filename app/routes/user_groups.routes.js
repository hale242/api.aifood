const { dbConn, resLimit } = require("../middleware");
const UserGroupsController = require("../controllers/usergroups.controller");

module.exports = function (app) {
  app.use(function (req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    next();
  });

  app.post(
    "/user_groups/add_group",
    [dbConn.dbConnect, resLimit.Sec10],
    UserGroupsController.addGroup
  );

  app.get(
    "/user_groups/get_group_list",
    [dbConn.dbConnect, resLimit.Sec10],
    UserGroupsController.viewGroups
  );

  app.post(
    "/user_groups/update_group/:id",
    [dbConn.dbConnect, resLimit.Sec10],
    UserGroupsController.editGroup
  );

  app.post(
    "/user_groups/update_status_group/:id",
    [dbConn.dbConnect, resLimit.Sec10],
    UserGroupsController.updateStatusGroup
  );

  app.post(
    "/user_groups/delete_group/:id",
    [dbConn.dbConnect, resLimit.Sec10],
    UserGroupsController.deleteGroup
  );

  app.get(
    "/user_groups/:id/",
    [dbConn.dbConnect, resLimit.Sec10],
    UserGroupsController.viewGroupById
  );

  app.get(
    "/user_groups/get_permissions/:id/",
    [dbConn.dbConnect, resLimit.Sec10],
    UserGroupsController.getAllPermissions
  );

  app.get(
    "/user_groups/check_permissions/:id/:module_id/",
    [dbConn.dbConnect, resLimit.Sec10],
    UserGroupsController.getPermission
  );
  

};


