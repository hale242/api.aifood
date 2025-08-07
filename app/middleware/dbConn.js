const GF = require("../middleware/GF");
const cryptoFn = require("../middleware/cryptoFn");
var bearerToken = "";
var agentName = "";
var _hostRds = "";
dbConnect = async (req, res, next) => {
  const bearerHeader = req.headers["authorization"];
  let _clientIP = req.header("x-forwarded-for").split(",");
  if (bearerHeader) {
    const bearer = bearerHeader.split(" ");
    bearerToken = bearer[1];
  } else {
    // Forbidden

    console.log(
      "Not bearerHeader Access",
      _clientIP,
      req.headers.origin,
      req.originalUrl
    );
    let issueObj = {
      actionForm: "Not bearerHeader Access",
      ipClient: _clientIP[0],
      hostSend: req.headers.host,
      path: req.originalUrl,
    };
    GF.reportIssue(issueObj);
    return res.status(401).send({
      status: "fail",
      message: "Unauthorized![91000]",
    });
    return;
  }

  if (bearerToken.length < 32) {
    return res.status(401).send({
      status: "fail",
      message: "Unauthorized![90000]",
    });
  }
  const clientKey = bearerToken.trim();
  const _bearerTokenDecode = cryptoFn.decrypt(bearerToken);

  //const endode_gen = cryptoFn.encrypt('food_master|rm-0jorxpcussxcsd708.mysql.ap-southeast-7.rds.aliyuncs.com');
  //console.log(_bearerTokenDecode);return;

  if (_bearerTokenDecode == "invalid") {
    return res.status(401).send({
      status: "fail",
      message: "Unauthorized![90019]",
    });
  }
  const tokenDecode = _bearerTokenDecode.split("|");

  if (tokenDecode.length == 2) {
    agentName = tokenDecode[0].trim();
    _hostRds = tokenDecode[1].trim();
  } else if (tokenDecode.length <= 0) {
    return res.status(401).send({
      status: "fail",
      message: "Unauthorized![90020]",
    });
  }

  let chkKey = agentName.substring(agentName.length - 2);
  if (chkKey != "db" && chkKey != "er") {
    return res.status(401).send({
      status: "fail",
      message: "Unauthorized![90009]",
    });
  }

  let dbName = agentName;

  const db = await require("../config/db.config.js")(dbName, _hostRds);

  if (String(db.isConn) === "90001") {
    return res.status(401).send({
      status: "fail",
      message: dbName + " Unauthorized![90001] key " + bearerToken,
    });
  }

  if (String(db.isConn) === "90002") {
    return res.status(401).send({
      status: "fail",
      message: dbName + " Unauthorized![90002] key " + bearerToken,
    });
  }

  if (String(db.isConn) === "00") {
    req.dbIntance = db;
    req.agentName = agentName;
    req.clientKey = clientKey;
    next();
  }
};

verifyToken = (req, res, next) => {
  const bearerHeader = req.headers["authorization"];
  if (bearerHeader) {
    const bearer = bearerHeader.split(" ");
    const bearerToken = bearer[1];
    req.token = bearerToken;
    next();
  } else {
    // Forbidden
    res.sendStatus(403);
  }
};

const dbConn = {
  dbConnect: dbConnect,
  verifyToken: verifyToken,
};

module.exports = dbConn;
