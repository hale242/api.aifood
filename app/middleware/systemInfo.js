class systemInfo {
  perfixInfo = async (db) => {
    var resObj = await db.sysconfig.findAll({
      //logging: console.log,
      attributes: {
        include: ["groupconfig"],
      },
      where: {
        [db.Op.or]: {
          groupconfig: "CHANEL",
          configname: {
            [db.Op.in]: [
              "SYSTEMNAME",
              "LOGO",
              "ROOTSTYLE",
              "THUSESTATUS",
              "HOMEURL",
              "LINEURL",
              "BG",
              "ACTIVITY",
              "WELCOMEMODAL",
              "AFURL",
              "COLORMAIN1",
              "COLORMAIN2",
              "COLORBG",
              "AISTATUS",
              "LINEID",
              "TRUESTATUS",
              "MA",
              "DEFUALTBONUS",
              "AUTOAFFWITHDRAW",
              "THEME",
              "CLIENTNAME",
              "APIGROUP",
              "CHANEL_URL",
              "CHANEL",
              "PREFIXCLOSED",
              "LANGDEFUALT",
              "LANGLIST",
              "RANDOMBOX",
            ],
          },
        },
      },
      order: [["updatedAt", "desc"]],
    });
    let datas = {};
    let langLists = {};
    let chanels = {};

    for (var index in resObj) {
      let vals = {};
      vals = resObj[index];

      if (index == 0) {
        datas["THEMELASTUPDATE"] = vals.updatedAt;
      }

      if (vals.configname == "APIGROUP") {
        if (vals.configvalue == "AMBSPORTBOOK101") {
          datas["ICONBTN"] = "omg";
        }
      }

      if (vals.configname == "LANGLIST") {
        if (vals.configvalue != "") {
          langLists = vals.configvalue.split(",");
          datas["LANGLISTS"] = langLists;
        }
      }

      if (vals.configname == "CLIENTNAME") {
        if (vals.configvalue.toLowerCase() == "mgm") {
          datas["ICONBTN"] = "mgm";
        } else if (vals.configvalue.toLowerCase() == "ssc168") {
          datas["ICONBTN"] = "ssc168";
        } else {
          if (datas["ICONBTN"] == null || datas["ICONBTN"] == "") {
            datas["ICONBTN"] = "mgm";
          }
        }
      }

      if (vals.configname == "ROOTSTYLE") {
        datas[vals.configname] = JSON.parse(vals.configvalue);
      } else if (resObj[index].dataValues.groupconfig == "CHANEL") {
        //chanels[vals.configname] = vals.configvalue;
        datas[`CONTACT_${vals.configname}`] = vals.configvalue;
      } else {
        datas[vals.configname] = vals.configvalue;
      }
    }
    if (datas["CLIENTNAME"]) {
      delete datas["CLIENTNAME"];
      delete datas["LANGLIST"];
    }

    //datas["CONTACT_CHANEL"] = chanels;
    //console.log(chanels);
    //await db.sequelize.close();
    return datas;
  };
  generalSetting = async (db) => {
    var resObj = await db.sysconfig.findAll({
      where: {
        groupconfig: "general",
      },
    });
    var datas = {};
    for (var index in resObj) {
      let vals = {};
      vals = resObj[index];
      datas[vals.configname] = vals.configvalue;
    }
    return datas;
  };
  apiConfig = async (db) => {
    var datas = {};
    try {
      var resObj = await db.sysconfig.findAll({
        where: {
          category: "ASKMEBET",
          configname: {
            [db.Op.in]: [
              "AGENTID",
              "KEY",
              "APIURL",
              "HASH",
              "CLIENTNAME",
              "APIGROUP",
            ],
          },
        },
      });

      for (var index in resObj) {
        let vals = {};
        vals = resObj[index];
        datas[vals.configname] = vals.configvalue;
      }
      datas["userAgent"] = "";
      if (datas.CLIENTNAME.toLowerCase() == "omg369") {
        datas["userAgent"] = "topup-0m89o1BXOWrz";
      } else if (datas.CLIENTNAME.toLowerCase() == "zcompany") {
        datas["userAgent"] = "topup-DeThWSduD03";
      } else if (datas.CLIENTNAME.toLowerCase() == "happywin") {
        datas["userAgent"] = "topup-e2FAa30b0EZ3";
      }

      return datas;
    } catch (er) {
      console.error(
        "apiConfig Error Connect Table sysconfig:",
        this.dateNow(),
        er
      );
      return datas;
    }
  };

  envConfig = async (db) => {
    var datas = {};
    try {
      var resObj = await db.sysconfig.findAll({
        //logging: console.log,
        where: {
          [db.Op.or]: {
            category: "PAYMENTGATEWAY",
            configname: {
              [db.Op.in]: [
                "PREFIX",
                "APICENTERURL",
                "AUTOLOGOUT_STATUS",
                "AUTOLOGOUT_TIME",
                "MINDEPOSIT",
                "THSMSPASS",
                "THSMSUSER",
                "THUSESTATUS",
              ],
            },
          },
        },
      });

      for (var index in resObj) {
        let vals = {};
        vals = resObj[index];
        datas[vals.configname] = vals.configvalue;
      }
      //console.log(datas);
      return datas;
    } catch (er) {
      console.error(
        "envConfig Error Connect Table sysconfig:",
        this.dateNow(),
        er
      );
      return datas;
    }
  };

  apiConfigBetflix = async (db) => {
    var resObj = await db.sysconfig.findAll({
      where: {
        category: "BETFLIX",
        configname: {
          [db.Op.in]: ["AGENTID", "KEY", "APIURL", "HASH", "CLIENTNAME"],
        },
      },
    });
    var datas = {};
    for (var index in resObj) {
      let vals = {};
      vals = resObj[index];
      datas[vals.configname] = vals.configvalue;
    }
    return datas;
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
}

module.exports = new systemInfo();
