module.exports = function(err, req, res, next) {

  console.error(err);

  if (err.name === "SequelizeValidationError") {
    return res.status(400).json({
      message: err.errors[0].message
    });
  }

  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({
      message: "Unauthorized"
    });
  }

  res.status(500).json({
    message: "Internal Server Error"
  });

};
