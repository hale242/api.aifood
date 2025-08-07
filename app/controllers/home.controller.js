const https = require("request");
const GF = require("../middleware/GF");
class HomeController {
  getConfig = async (req, res) => {
    try {
      let db = req.dbIntance;

      var url_img = GF.getURLimage();

      var result = await db.sysconfig.findAll({
        attributes: ["configname", "configvalue"],
        where: {
          configname: [
            "LINEURL",
            "WELCOMEMODAL",
            "AFURL",
            "CLIENTNAME",
            "PREFIX",
            "AISTATUS",
            "TRUESTATUS",
            "THEME",
            "HOMEURL",
          ],
        },
      });

      for (let i = 0; i < result.length; i++) {
        var datas = result[i];

        if (datas.configname == "WELCOMEMODAL") {
          result[i].configvalue = url_img + "/" + datas.configvalue;
        }
      }

      res.json({
        status: "done",
        msg: "Success!",
        result: result,
      });
    } catch (error) {
      console.log(error);
      res.status(500).send("Not connect!");
    }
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
      return false;
    } else {
      return true;
    }
  };

  getApiBaccarat = async (req, res) => {
    var _this = this;
    try {
      let params = req.body;
      var memberusername = params.memberusername;
      let apiurl = "https://baccaratlock.com/web/api/register";
      var options = {
        url: apiurl,
        timeout: 2500,
        headers: {
          "Cache-Control": "no-cache",
        },
        form: {
          user: memberusername,
          pass: "123",
        },
      };

      https.post(options, async function (error, response) {
        if (error) {
          console.error(
            `getApiBaccarat1 Register ${_this.dateNow()}: ${error}`
          );
          res.json({
            status: "Fail !",
            msg: "Game Fail Register!",
          });
          return;
        }
        var resultJson = {};
        resultJson = JSON.parse(response.body);

        if (resultJson.status == 0 || resultJson.status == 1) {
          let apiurl =
            "https://baccaratlock.com/web/api/login?user=" +
            memberusername +
            "&pass=123";

          var options = {
            url: apiurl,
            method: "get",
            timeout: 2500,
            headers: {
              "Cache-Control": "no-cache",
            },
          };

          https.get(options, async function (error, responsez) {
            if (error) {
              console.error(
                `getApiBaccarat2 Login ${_this.dateNow()} : ${error}`
              );
              res.json({
                status: "Fail !",
                msg: "Game Fail Login!",
              });

              return;
            }

            var resultJsonz = {};

            resultJsonz = JSON.parse(responsez.body);

            res.json({
              status: "Success !",
              msg: "Game Login!",
              datas: resultJsonz,
            });
          });
        } else {
          res.json({
            status: "Fail !",
            msg: "Game Fail Login!",
          });
        }
      });
    } catch (error) {
      console.log(`getApiBaccarat Error catch ${_this.dateNow()}`, error);
      res.status(500).send("Not connect!");
    }
  };

  getActivity = async (req, res) => {
    try {
      let db = req.dbIntance;
      var memberid = req.body.memberid;
      var memberusername = req.body.memberusername;
      var actionto = req.body.actionto;
      let _configName =
        actionto && actionto == "speacial" ? "RANDOMBOX" : "ACTIVITY";

      if (memberid > 0) {
        var result_config = await db.sysconfig.findAll({
          attributes: ["configname", "configvalue"],
          where: { configname: _configName },
        });

        var result = await db.membergame.findOne({
          attributes: ["gameusername", "gamepassword"],
          where: {
            memberid: memberid,
          },
        });

        if (result != "" && result != null) {
          let _mode = [];
          var gameusername = result.gameusername;
          var gamepassword = result.gamepassword;
          var url_activity = result_config[0].configvalue;
          let return_link = `${url_activity}activity_auth?username=${gameusername}&password=${gamepassword}&userstamp=${memberusername}`;

          if (actionto && actionto.length > 0) {
            _mode = url_activity.split("?");
            if (_mode.length > 1) {
              if (_mode[1]) {
                url_activity = _mode[0];
                return_link = `${url_activity}activity_auth?username=${gameusername}&password=${gamepassword}&userstamp=${memberusername}&${_mode[1]}`;
              }
            }
          }

          res.json({
            status: "done",
            msg: "Success!",
            result: return_link,
          });
        } else {
          res.json({
            status: "fail",
            msg: "Wrong Member!",
          });
        }
      } else {
        res.json({
          status: "fail",
          msg: "Invalid Member!",
        });
      }
    } catch (error) {
      console.log("getActivity:", error);
      res.status(500).send("Not connect!");
    }
  };

  dateNow = () => {
    let date_ob = new Date();

    // current date
    // adjust 0 before single digit date
    let date = ("0" + date_ob.getDate()).slice(-2);

    // current month
    let month = ("0" + (date_ob.getMonth() + 1)).slice(-2);

    // current year
    let year = date_ob.getFullYear();

    // current hours
    let hours = date_ob.getHours();

    // current minutes
    let minutes = date_ob.getMinutes();

    // current seconds
    let seconds = ("0" + date_ob.getSeconds()).slice(-2); //date_ob.getSeconds();
    let remainTime =
      year +
      "-" +
      month +
      "-" +
      date +
      " " +
      hours +
      ":" +
      minutes +
      ":" +
      seconds;
    return remainTime;
  };

  dateYMD2 = () => {
    let date_ob = new Date();
    let date = ("0" + date_ob.getDate()).slice(-2);
    let month = ("0" + (date_ob.getMonth() + 1)).slice(-2);
    let year = date_ob.getFullYear();
    return `${year}${month}${date}`;
  };
}

module.exports = new HomeController();
