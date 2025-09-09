const jwt = require("jsonwebtoken");

const { findUserByProperty } = require("../service/userService");
const customError = require("../utils/customError");

const authVerifyMiddleware = async (req, res, next) => {
  try {
    const { authorization } = req.headers;
    if (!authorization) {
      return res.status(401).json({
        status: "fail",
        message: "unauthorized request",
      });
    }
    const token = authorization.split(" ")[1];
    // checking token validation
    jwt.verify(token, process.env.JWT_SECRET, async function (err, decoded) {
      if (err) {
        return res.status(403).json({
          status: "fail",
          message: "forbidden",
        });
      }
      // if token is valid and find user in my database
      const user = await findUserByProperty("_id", decoded._id);
      if (!user) throw customError(401, "invalid token");

      req.headers._id = decoded._id;
      req.headers.email = decoded.email;

      next();
    });
  } catch (error) {
    next(error);
  }
};

module.exports = authVerifyMiddleware;
