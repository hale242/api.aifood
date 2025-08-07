const GF = require("../middleware/GF");
const rateLimit = require("express-rate-limit");
const Sec1 = rateLimit({
  windowMs: 1000 * 1,
  max: 1,
  standardHeaders: true,
  legacyHeaders: false,
  handler: function (req, res) {
    let _clientIP = req.header("x-forwarded-for").split(",");
    let _memberUsername = req.memberUsername ? req.memberUsername : "";
    let issueObj = {
      actionForm: "RateLimit-Sec1",
      ipClient: _clientIP[0],
      hostSend: req.headers.host,
      path: req.originalUrl,
    };
    GF.reportIssue(issueObj);
    console.error(
      "[rateLimit1/1]",
      _memberUsername,
      req.headers.origin,
      req.originalUrl
    );
    return res.status(400).send({
      status: 429,
      msg: "Too many Request 1/Sec",
    });
  },
});
const Sec3 = rateLimit({
  windowMs: 1000 * 3,
  max: 3,
  standardHeaders: true,
  legacyHeaders: false,
  handler: function (req, res) {
    let _clientIP = req.header("x-forwarded-for").split(",");
    let _memberUsername = req.memberUsername ? req.memberUsername : "";
    let issueObj = {
      actionForm: "RateLimit-Sec3",
      ipClient: _clientIP[0],
      hostSend: req.headers.host,
      path: req.originalUrl,
    };
    GF.reportIssue(issueObj);
    console.error(
      "[rateLimit3/3]",
      _memberUsername,
      req.headers.origin,
      req.originalUrl
    );
    return res.status(400).send({
      status: 429,
      msg: "Too many Request 3/Sec",
    });
  },
});

const Minut1 = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  handler: function (req, res) {
    let _clientIP = req.header("x-forwarded-for").split(",");
    let _memberUsername = req.memberUsername ? req.memberUsername : "";
    let issueObj = {
      actionForm: "RateLimit-Minut1",
      ipClient: _clientIP[0],
      hostSend: req.headers.host,
      path: req.originalUrl,
    };
    GF.reportIssue(issueObj);
    console.error(
      "[rateLimitMinut1/100]",
      dateNowAccess(),
      _clientIP[0],
      _memberUsername,
      req.headers.origin,
      req.originalUrl
    );
    return res.status(400).send({
      status: 429,
      msg: "Too many Request",
    });
  },
});

const Sec5 = rateLimit({
  windowMs: 1000 * 5,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  handler: function (req, res) {
    let _clientIP = req.header("x-forwarded-for").split(",");
    let _memberUsername = req.memberUsername ? req.memberUsername : "";
    let issueObj = {
      actionForm: "RateLimit-Sec5",
      ipClient: _clientIP[0],
      hostSend: req.headers.host,
      path: req.originalUrl,
    };
    GF.reportIssue(issueObj);
    console.error(
      "[rateLimit5/100]",
      dateNowAccess(),
      _clientIP[0],
      _memberUsername,
      req.headers.origin,
      req.originalUrl
    );
    return res.status(400).send({
      status: 429,
      msg: "Too many Request 5/Sec",
    });
  },
});

const Sec10 = rateLimit({
  windowMs: 1000 * 10,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  handler: function (req, res) {
    let _clientIP = req.header("x-forwarded-for").split(",");
    let _memberUsername = req.memberUsername ? req.memberUsername : "";
    let issueObj = {
      actionForm: "RateLimit-Sec10",
      ipClient: _clientIP[0],
      hostSend: req.headers.host,
      path: req.originalUrl,
    };
    GF.reportIssue(issueObj);
    console.error(
      "[rateLimit10/100]",
      dateNowAccess(),
      _clientIP[0],
      _memberUsername,
      req.headers.origin,
      req.originalUrl
    );
    return res.status(400).send({
      status: 429,
      msg: "Too many Request 10/Sec",
    });
  },
});

const Sec1010 = rateLimit({
  windowMs: 1000 * 10,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: function (req, res) {
    let _clientIP = req.header("x-forwarded-for").split(",");
    let _memberUsername = req.memberUsername ? req.memberUsername : "";
    let issueObj = {
      actionForm: "RateLimit-Sec1010",
      ipClient: _clientIP[0],
      hostSend: req.headers.host,
      path: req.originalUrl,
    };
    GF.reportIssue(issueObj);
    console.error(
      "[rateLimit10/10]",
      dateNowAccess(),
      _clientIP[0],
      _memberUsername,
      req.headers.origin,
      req.originalUrl
    );
    return res.status(429).send({
      status: 429,
      msg: "Too many Request",
    });
  },
});

dateNowAccess = () => {
  let date_ob = new Date();
  let date = ("0" + date_ob.getDate()).slice(-2);
  let month = ("0" + (date_ob.getMonth() + 1)).slice(-2);
  let year = date_ob.getFullYear();
  let hours = ("0" + date_ob.getHours()).slice(-2);
  let minutes = ("0" + date_ob.getMinutes()).slice(-2);
  let seconds = ("0" + date_ob.getSeconds()).slice(-2);
  let remainTime = `${year}-${month}-${date} ${hours}:${minutes}:${seconds}`;
  return remainTime;
};

const resLimit = {
  Sec1: Sec1,
  Sec3: Sec3,
  Sec5: Sec5,
  Sec10: Sec10,
  Sec1010: Sec1010,
  Minut1: Minut1,
};

module.exports = resLimit;
