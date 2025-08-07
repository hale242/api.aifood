const moment = require("moment");

module.exports = (dbCon, Sequelize) => {
  const customers = dbCon.define(
    "customers",
    {
      customer_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      customer_shopname: Sequelize.STRING,
      db_name: Sequelize.STRING,
      store_name: Sequelize.STRING,
      email: Sequelize.STRING,
      mobile: Sequelize.STRING,
      phone: Sequelize.STRING,
      start_date: Sequelize.DATE,
      expired_date: Sequelize.DATE,
      package: Sequelize.STRING,
      package_name: Sequelize.STRING,
      active_status: Sequelize.ENUM("Y", "N"),
      status: Sequelize.ENUM("Y", "N"),
      createdAt: {
        type: Sequelize.DATE,
        get() {
          return moment(this.getDataValue("createdAt")).format("YYYY-MM-DD HH:mm:ss");
        },
      },
      updatedAt: {
        type: Sequelize.DATE,
        get() {
          return moment(this.getDataValue("updateAt")).format("YYYY-MM-DD HH:mm:ss");
        },
      },
    },
    {
      freezeTableName: true,
    }
  );

  return customers;
};
