const moment = require("moment");

module.exports = (dbCon, Sequelize) => {
  const customer_order = dbCon.define(
    "customer_order",
    {
      order_id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      customer_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      order_number: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      order_qty: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      branch_id: Sequelize.INTEGER,
      coupon_id: Sequelize.INTEGER,
      coupon_code: Sequelize.STRING(200),
      coupon_name: Sequelize.STRING(200),
      coupon_price: {
        type: Sequelize.DECIMAL(16, 2),
        allowNull: false,
      },
      royalty_earn_point: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      royalty_burn_point: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      order_price: {
        type: Sequelize.DECIMAL(16, 2),
        allowNull: false,
      },
      order_status: {
        type: Sequelize.STRING(10),
        allowNull: false,
        defaultValue: 'Pending',
      },
      order_payment_name: Sequelize.STRING(155),
      order_payment_date: Sequelize.DATE,
      order_note: Sequelize.TEXT,
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        get() {
          return moment(this.getDataValue("createdAt")).format("YYYY-MM-DD HH:mm:ss");
        },
      },
      createdBy: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      updatedAt: {
        type: Sequelize.DATE,
        get() {
          const val = this.getDataValue("updatedAt");
          return val ? moment(val).format("YYYY-MM-DD HH:mm:ss") : null;
        },
      },
      updateBy: Sequelize.INTEGER,
    },
    {
	  tableName: 'customer_order',
      freezeTableName: true,
    }
  );

  return customer_order;
};
