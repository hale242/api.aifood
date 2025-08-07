const dbpassword = "server@2025!";
const dbdialect = "mysql";
const dbMasterName = 'food_master';
const Sequelize = require("sequelize");
const Op = Sequelize.Op;
const literal = Sequelize.literal;

module.exports = async function (dbName, _hostRds) {
  var db = {};
  var dbCon = {};
  dbCon[dbName] = new Sequelize(dbName, dbName, dbpassword, {
    logging: false, //console.log,
    host: _hostRds,
    dialect: dbdialect,
    timezone: "Asia/Bangkok",
    dialectOptions: {
      timezone: "local",
    },
    pool: {
      max: 5,
      acquire: 5000,
      idle: 250,
      evict: 300,
    },
  });
  
  var dbConMaster = {};
  
  dbConMaster[dbName] = new Sequelize(dbName, dbName, dbpassword, {
    logging: false, //console.log,
    host: _hostRds,
    dialect: dbdialect,
    timezone: "Asia/Bangkok",
    dialectOptions: {
      timezone: "local",
    },
    pool: {
      max: 5,
      acquire: 5000,
      idle: 250,
      evict: 300,
    },
  });
	

  let chkDBCode = await dbCon[dbName]
    .authenticate()
    .then(() => {
      return "00";
    })
    .catch((err) => {
      console.error("Unable to connect to the database:", err.name);
      return "90002";
    });

  db.isConn = chkDBCode;

  if (String(chkDBCode) === "00") {
    db.sequelize = dbCon[dbName];
    db.Op = Op;
    db.literal = literal;

    if(dbName == 'food_master'){
      db.customers   = require("../models/master/customers.model.js")(dbCon[dbName], Sequelize);
    }else{
      db.users            = require("../models/users.model.js")(dbCon[dbName], Sequelize);
      db.user_groups      = require("../models/user_groups.model.js")(dbCon[dbName], Sequelize);
      db.group_permission = require("../models/group_permission.model.js")(dbCon[dbName],Sequelize);
      db.modules          = require("../models/modules.model.js")(dbCon[dbName],Sequelize);
      db.branchs          = require("../models/branchs.model.js")(dbCon[dbName], Sequelize);
      db.customers        = require("../models/customers.model.js")(dbCon[dbName], Sequelize);
	  db.coupons          = require("../models/coupons.model.js")(dbCon[dbName], Sequelize);
	  db.customer_order   = require("../models/customer_order.model.js")(dbCon[dbName], Sequelize);
		
	  db.customer_order.belongsTo(db.branchs, { foreignKey: 'branch_id', as: 'branch' });
	  db.customer_order.belongsTo(db.customers, { foreignKey: 'customer_id', as: 'customer' });
	}
  }

  return db;
};
