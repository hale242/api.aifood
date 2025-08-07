const moment = require("moment");
module.exports = (dbCon, Sequelize) => {
  const user_groups = dbCon.define(
    "user_groups",
    {
        group_id:       { type: Sequelize.INTEGER, primaryKey: true},
        group_name:     { type: Sequelize.STRING, allowNull: false },
        active_status: {
            type: Sequelize.STRING,
        },
        status: {
            type: Sequelize.STRING,
        },
        createBy:       { type: Sequelize.INTEGER },
        updateBy:       { type: Sequelize.INTEGER },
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
  return user_groups;
};
