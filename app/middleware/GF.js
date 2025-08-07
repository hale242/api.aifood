const https = require("request");
const systemInfo = require("../middleware/systemInfo");
const md5 = require("md5");
var ipCountAll = 0;
var ipCount = 0;
var ipClient = "";
class GF {
  reportIssue = (params, reportNums) => {
	  return;
    ipCountAll++;
    if (ipClient == params.ipClient) {
      ipCount++;
    }
    ipClient = params.ipClient;
    let reportNum = reportNums ? reportNums : 20;
    if (parseInt(ipCount) >= reportNum) {
      //let apiurl = "https://redtriger.bigwin.zone/triger";
      var options = {
        url: apiurl,
        timeout: 2000,
        json: {
          hostSend: `ipCount ${ipCountAll} ${params.hostSend}`,
          actionForm: params.actionForm,
          ipClient: params.ipClient,
          path: params.path,
        },
      };
      https.post(options, function (error, response) {});
      ipCount = 0;
      ipClient = "";
    }

    return false;
  };

  getAPIGameReal = async (db, apiPath, options) => {
    try {
      var _this = this;
      let _username = "";
      let _password = "";
      let _signature = "";
      var _apiConfig = await systemInfo.apiConfig(db);

      let apiurl = `${_apiConfig.APIURL}${apiPath}${_apiConfig.KEY}`;

      _username = options.json.username;
      _password = options.json.password;
      _signature = md5(`${_username}:${_password}:${_apiConfig.CLIENTNAME}`);
      options.json.signature = _signature;
      options.url = apiurl;
      var resultJson = {
        httpCode: 0,
        connectTime: 0,
        body: "",
      };

      options.time = true;

      var response = await new Promise(function (resolve, reject) {
        https(options, function (error, response, body) {
          if (error) {
            console.error(
              `getAPIGameReal Error Step1 ${_this.dateNowAccess()} : ${error}`
            );
          }
          if (!error && response.statusCode == 200) {
            resultJson.connectTime = response.elapsedTime;
            resultJson.httpCode = response.statusCode;
            resultJson.body = body;
            resolve(resultJson);
          } else if (!error && response.statusCode != 200) {
            resultJson.httpCode = response.statusCode;
            if (response.statusCode != 500 || response.statusCode != 404) {
              resultJson.connectTime = response.elapsedTime;
              resultJson.body = body;
            } else {
              console.log(
                `getAPIGameReal Reject Code ${_this.dateNowAccess()} : ${
                  response.statusCode
                }: ${body}`
              );
              resultJson.connectTime = response.elapsedTime;
              resultJson.body = body;
            }
            resolve(resultJson);
          } else {
            console.log(
              `getAPIGameReal Reject ${_this.dateNowAccess()} : ${error}`
            );
            reject(resultJson);
          }
        });
      });
      return response;
    } catch (er) {
      console.error(`getAPIGameReal Error  ${_this.dateNowAccess()} `, er);
    }
  };
  getAPICenterBigwin = async (db, apiPath, options) => {
    try {
      var _this = this;
      var _envConfig = await systemInfo.envConfig(db);
      var _prefix = _envConfig.PREFIX.trim().toLowerCase();
      var buff = Buffer.from(_prefix);
      var base64Prefix = buff.toString("base64");
      base64Prefix = _this.GFreplaceStrAll(base64Prefix, "=", "");
      let apiurl = `${_envConfig.APICENTERURL}/${base64Prefix}${apiPath}`;
      options.url = apiurl.trim();
      var resultJson = {
        httpCode: 0,
        body: {
          msg: "เกิดข้อผิดพลาด[C5001]",
        },
      };
      var response = await new Promise(function (resolve, reject) {
        https(options, function (error, response, body) {
          if (error) {
            console.error(
              `getAPICenterBigwin Error Step1 ${_this.dateNowAccess()} ErrorPath ${apiPath} ErrMsg: ${error}`
            );
            resultJson.body = {
              msg: "เกิดข้อผิดพลาด[C5002] Timeout!",
            };
            resolve(resultJson);
          }

          if (!error && response.statusCode == 200) {
            resultJson.httpCode = response.statusCode;

            //console.log(body);

            if (_this.isJson(body)) {
              resultJson.body = JSON.parse(body);
            } else {
              console.error(
                ` ${_this.dateNowAccess()} Error getAPICenterBigwin Response not Json:`,
                body
              );
              resultJson.body = body;
            }

            resolve(resultJson);
          } else if (!error && response.statusCode != 200) {
            resultJson.httpCode = response.statusCode;
            if (response.statusCode != 500 || response.statusCode != 404) {
              if (_this.isJsonText(body)) {
                resultJson.body = JSON.parse(body);
              } else {
                resultJson.body = body;
              }
            } else {
              console.log(
                `getAPICenterBigwin Reject Code  ${_this.dateNowAccess()} ErrorPath ${apiPath} : ${
                  response.statusCode
                }: ${body}`
              );
              resultJson.body = body;
            }
            resolve(resultJson);
          } else {
            console.log(
              `getAPICenterBigwin Reject ErrorPath ${apiPath} ErrMsg: ${error}`
            );
            resolve(resultJson);
          }
        });
      });
      return response;
    } catch (er) {
      console.error(
        `catch function getAPICenterBigwin Error ${_this.dateNowAccess()}`,
        er
      );

      return {
        httpCode: 0,
        body: {
          msg: "เกิดข้อผิดพลาด[E5002]",
        },
      };
    }
  };

  getAPICenterBigwinPath = async (db, options) => {
    try {
      var _this = this;
      var _envConfig = await systemInfo.envConfig(db);
      var _prefix = _envConfig.PREFIX.trim().toLowerCase();
      var buff = Buffer.from(_prefix);
      var base64Prefix = buff.toString("base64");
      let apiurl = `${_envConfig.APICENTERURL}/${base64Prefix}`;

      return apiurl;
    } catch (error) {
      console.log("getAPICenterBigwinPath", error);
    }
  };

  getURLimage = () => {
    return "https://bigwin.s3.ap-southeast-1.amazonaws.com";
  };

  dateTime = (datetime) => {
    //console.log(datetime);
    if (!datetime) {
      return "-";
    }
    return datetime
      .toISOString()
      .replace(/T/, " ") // replace T with a space
      .replace(/\..+/, "");
  };

  isJson = (str) => {
    try {
      JSON.parse(str);
    } catch (e) {
      return false;
    }
    return true;
  };

  isJsonText = (text) => {
    if (
      /^[\],:{}\s]*$/.test(
        text
          .replace(/\\["\\\/bfnrtu]/g, "@")
          .replace(
            /"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
            "]"
          )
          .replace(/(?:^|:|,)(?:\s*\[)+/g, "")
      )
    ) {
      return true;
    } else {
      return false;
    }
  };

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

  GFreplaceStrAll = (string, search, replace) => {
    return string.split(search).join(replace);
  };
}

module.exports = new GF();
