const multer = require("multer");
const path = require("path");
const { dbConn, resLimit } = require("../middleware");
const CustomersController = require("../controllers/customers.controller");

const fs = require("fs");
const uploadPath = path.join(__dirname, "../../../uploads/customers");

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

// ตั้งค่า multer สำหรับการอัปโหลดรูปภาพ
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "_" + file.originalname);
  },
});

const upload = multer({ storage });

module.exports = function (app) {
  app.use(function (req, res, next) {
    res.header("Access-Control-Allow-Headers", "x-access-token, Origin, Content-Type, Accept");
    next();
  });

  app.get(
    "/customers/get_customers_list",
    [dbConn.dbConnect, resLimit.Sec10],
    CustomersController.getCustomers
  );
	
  app.get(
    "/customers/get_customers_list/:customer_id/orders",
    [dbConn.dbConnect, resLimit.Sec10],
    CustomersController.getCustomerOrders
  );
	
  app.post(
    "/customers/add",
    [dbConn.dbConnect, resLimit.Sec10, upload.single("picture")],
    CustomersController.add
  );

  app.post(
    "/customers/edit",
    [dbConn.dbConnect, resLimit.Sec10, upload.single("picture")],
    CustomersController.edit
  );

  app.get(
    "/customers/:customer_id",
    [dbConn.dbConnect, resLimit.Sec10],
    CustomersController.view
  );

  app.post(
    "/customers/delete/:customer_id",
    [dbConn.dbConnect, resLimit.Sec10],
    CustomersController.delete
  );
	
};
