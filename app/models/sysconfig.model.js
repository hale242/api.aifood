const moment = require("moment");
module.exports = (dbCon, Sequelize) => {
  const sysconfig = dbCon.define(
    "sysconfig",
    {
      configid: {
        type: Sequelize.INTEGER,
        primaryKey: true,
      },
      configname: {
        type: Sequelize.STRING,
      },
      configvalue: {
        type: Sequelize.STRING,
      },
      category: {
        type: Sequelize.STRING,
      },
      updatedAt: {
        type: Sequelize.DATE,
        get() {
          return moment(this.getDataValue("updatedat")).format(
            "YYYY-MM-DD HH:mm:ss"
          );
        },
      },
    },
    {
      freezeTableName: true,
    }
  );
  return sysconfig;
};
