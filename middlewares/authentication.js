const { verifyToken } = require("../helpers/jwt");


module.exports = function(req, res, next) {

  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const token = authHeader.split(" ")[1];

    const payload = verifyToken(token);

    req.user = payload;

    next();

  } catch (err) {
    res.status(401).json({ message: "Unauthorized" });
  }

};
