const { dbConn, resLimit, authJwt } = require("../middleware");
const memberController = require("../controllers/member.controller");
const bankController = require("../controllers/bank.controller");
module.exports = function (app) {
  app.use(function (req, res, next) {
    res.header(
      "Access-Control-Allow-Headers",
      "x-access-token, Origin, Content-Type, Accept"
    );
    // res.setTimeout(100);
    // console.log("Header-xxx");
    next();
  });

  app.post(
    "/member/getSatang/",
    [authJwt.verifyToken, resLimit.Sec5, dbConn.dbConnect],
    bankController.getSatang
  );

  app.post(
    "/member/getQRCode/",
    [authJwt.verifyToken, resLimit.Sec5, dbConn.dbConnect],
    bankController.getPaymentGetWay
  );

  app.post(
    "/member/getBalance/",
    [authJwt.verifyToken, resLimit.Sec5, dbConn.dbConnect],
    memberController.getCreditBalance
  );

  app.post(
    "/member/checkPhone/",
    [dbConn.dbConnect, resLimit.Sec5],
    memberController.checkPhone
  );

  app.post(
    "/member/checkOTP/",
    [dbConn.dbConnect, resLimit.Sec5],
    memberController.checkOTP
  );

  app.post(
    "/member/confirmRegister/",
    [dbConn.dbConnect, resLimit.Sec5],
    memberController.confirmRegister
  );
  app.post(
    "/member/banklist/",
    [dbConn.dbConnect, resLimit.Sec5],
    memberController.banklist
  );
  app.post(
    "/member/profile/",
    [authJwt.verifyToken, dbConn.dbConnect, resLimit.Sec5],
    memberController.profile
  );

  app.post(
    "/member/lastlogin/",
    [authJwt.verifyToken, dbConn.dbConnect, resLimit.Sec5],
    memberController.lastLogin
  );

  app.post(
    "/member/withdraw/",
    [authJwt.verifyToken, dbConn.dbConnect, resLimit.Sec5],
    memberController.memberWithdraw
  );

  app.post(
    "/member/updateProfile/",
    [authJwt.verifyToken, dbConn.dbConnect, resLimit.Sec5],
    memberController.updateProfile
  );

  app.post(
    "/member/changePass/",
    [authJwt.verifyToken, dbConn.dbConnect, resLimit.Sec5],
    memberController.changePass
  );

  app.post(
    "/bank/deposit/",
    [authJwt.verifyToken, dbConn.dbConnect, resLimit.Sec5],
    bankController.getBankDeposit
  );

  app.post(
    "/member/history/",
    [dbConn.dbConnect, resLimit.Sec5],
    memberController.getHistory
  );

  app.post(
    "/member/recommend/",
    [dbConn.dbConnect, resLimit.Sec5],
    memberController.Recommend
  );

  app.post(
    "/member/income/",
    [dbConn.dbConnect, resLimit.Sec5],
    memberController.Income
  );

  app.post(
    "/member/memberList/",
    [dbConn.dbConnect, resLimit.Sec5],
    memberController.memberList
  );

  app.post(
    "/member/summariesByMember/",
    [dbConn.dbConnect, resLimit.Sec5],
    memberController.summariesByMember
  );

  app.post(
    "/member/statistics/",
    [dbConn.dbConnect, resLimit.Sec5],
    memberController.statistics
  );

  app.post(
    "/member/withdrawIncome/",
    [dbConn.dbConnect, resLimit.Sec5],
    memberController.withdrawIncome
  );

  app.post(
    "/member/withdraw_affiliate/",
    [authJwt.verifyToken, dbConn.dbConnect, resLimit.Sec5],
    memberController.withdrawAffType
  );

  app.post(
    "/member/cashback/",
    [authJwt.verifyToken, dbConn.dbConnect, resLimit.Sec5],
    memberController.cashback
  );

  app.post(
    "/member/withdraw_cashback/",
    [authJwt.verifyToken, dbConn.dbConnect, resLimit.Sec5],
    memberController.withdrawCashback
  );
};
