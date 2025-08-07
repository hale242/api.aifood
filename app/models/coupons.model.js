const moment = require("moment");

module.exports = (dbCon, Sequelize) => {
  const coupons = dbCon.define(
    "coupons", // Model name
    {
	  coupon_id: {
        type: Sequelize.INTEGER,
		primaryKey: true,
      },
      campaign_name_th: {
        type: Sequelize.STRING(255),
      },
      campaign_name_en: {
        type: Sequelize.STRING(255),
      },
      coupon_code: {
        type: Sequelize.STRING(100),
      },
      start_date: {
		type: Sequelize.DATE,
        get() {
          return moment(this.getDataValue("start_date")).format("YYYY-MM-DD HH:mm:ss");
        },      
	  },
      end_date: {
		type: Sequelize.DATE,
        get() {
          return moment(this.getDataValue("end_date")).format("YYYY-MM-DD HH:mm:ss");
        },
      },
      discount_type: {
        type: Sequelize.ENUM('B', 'P'),
        defaultValue: 'B',
      },
      discount_value: {
        type: Sequelize.DOUBLE,
      },
      min_order_amount: {
        type: Sequelize.DOUBLE,
      },
      num_of_usage: {
        type: Sequelize.ENUM('U', 'L', 'M'),
        defaultValue: 'U',
      },
      limit_usages: {
        type: Sequelize.INTEGER,
      },
      per_account: {
        type: Sequelize.INTEGER,
      },
      customer: {
        type: Sequelize.ENUM('N', 'M'),
        defaultValue: 'N',
      },
      customer_group: {
        type: Sequelize.STRING(255),
      },
      active_status: {
        type: Sequelize.ENUM('Y', 'N'),
        defaultValue: 'Y',
      },
      status: {
        type: Sequelize.ENUM('Y', 'N'),
        defaultValue: 'Y',
      },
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
      freezeTableName: true
    }
  );

  return coupons;
};