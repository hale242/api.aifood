checkDuplicateUsernameOrEmail = (req, res, next) => {
  const prefix = req.params.prefix;
  const db = require("../config/db.config.js")(prefix);
  const User = db.user;
  User.findOne({
    where: {
      username: req.body.username,
    },
  }).then((user) => {
    if (user) {
      res.status(400).send({
        message: "Failed! Username is already in use!",
      });
      return;
    }

    // Email
    User.findOne({
      where: {
        email: req.body.email,
      },
    }).then((user) => {
      if (user) {
        res.status(400).send({
          message: "Failed! Email is already in use!",
        });
        return;
      }

      next();
    });
  });
};

isPrefix = (req, res, next) => {
  let prefix = Buffer.from(req.params.prefix, "base64");
  req.isPrefix = prefix;
  next();
  return;
};

const verifySignUp = {
  checkDuplicateUsernameOrEmail: checkDuplicateUsernameOrEmail,
  isPrefix: isPrefix,
};

module.exports = verifySignUp;
