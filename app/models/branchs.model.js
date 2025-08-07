const moment = require("moment");

module.exports = (dbCon, Sequelize) => {
  const branchs = dbCon.define(
    "branchs",
    {
      branch_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      branch_name: Sequelize.STRING,
      branch_prefix: Sequelize.STRING,
      contact_name: Sequelize.STRING,
      email: Sequelize.STRING,
      mobile: Sequelize.STRING,
      phone: Sequelize.STRING,
      lineid: Sequelize.STRING,
      address: Sequelize.STRING,
      city: Sequelize.STRING,
      postcode: Sequelize.STRING,
      state: Sequelize.STRING,
      country_id: Sequelize.INTEGER,
      branch_online: Sequelize.ENUM("Y", "N"),
      active_status: Sequelize.ENUM("Y", "N"),
      status: Sequelize.ENUM("Y", "N"),
      createdBy: Sequelize.INTEGER,
      createdAt: {
        type: Sequelize.DATE,
        get() {
          return moment(this.getDataValue("createdAt")).format("YYYY-MM-DD HH:mm:ss");
        },
      },
      updateBy: Sequelize.INTEGER,
      updatedAt: {
        type: Sequelize.DATE,
        get() {
          return moment(this.getDataValue("updatedAt")).format("YYYY-MM-DD HH:mm:ss");
        },
      },
    },
    {
      freezeTableName: true,
    }
  );

  return branchs;
};
