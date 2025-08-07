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
      customer_code: Sequelize.STRING,
      customer_group_id: Sequelize.INTEGER,
      customer_point: Sequelize.INTEGER,
      name: Sequelize.STRING,
      email: Sequelize.STRING,
      phone: Sequelize.STRING,
      address: Sequelize.TEXT,
      gender: Sequelize.ENUM("M", "F", "H"),
      birthday: Sequelize.DATE,
      picture: Sequelize.STRING,
      line: Sequelize.STRING,
      line_id: Sequelize.STRING,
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
