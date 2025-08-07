const moment = require("moment");
module.exports = (dbCon, Sequelize) => {
  const users = dbCon.define(
    "users",
    {
      user_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
      },
      user_group_id: {
        type: Sequelize.INTEGER,
      },
      name: {
        type: Sequelize.STRING,
      },
      email: {
        type: Sequelize.STRING,
      }, 
      username: {
        type: Sequelize.STRING,
      },
      password: {
        type: Sequelize.STRING,
      },
      active_status: {
        type: Sequelize.STRING,
      },
      status: {
        type: Sequelize.STRING,
      },
      last_login_ip: {
        type: Sequelize.STRING,
      },
      last_login_dtm: {
        type: Sequelize.DATE,
        get() {
          return moment(this.getDataValue("last_login_dtm")).format(
            "YYYY-MM-DD HH:mm:ss"
          );
        },
      },
      createdAt: {
        type: Sequelize.DATE,
        get() {
          return moment(this.getDataValue("createdAt")).format(
            "YYYY-MM-DD HH:mm:ss"
          );
        },
      },

      updatedAt: {
        type: Sequelize.DATE,
        get() {
          return moment(this.getDataValue("updatedAt")).format(
            "YYYY-MM-DD HH:mm:ss"
          );
        },
      },
    },
    {
      freezeTableName: true,
    }
  );
  return users;
};
