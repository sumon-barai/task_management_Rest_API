const bcrypt = require("bcrypt");
const { registerService } = require("../service/authServer");
const { findUserByProperty } = require("../service/userService");
const customError = require("../utils/customError");
const createToken = require("../utils/createToken");

const register = async (req, res, next) => {
  try {
    const reqBody = req.body;

    // user email checking is email exists
    if (!reqBody.email) {
      throw customError(400, "user email required");
    }

    const user = await registerService(reqBody);

    delete user._doc.password;
    return res.status(200).json({
      message: "success",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw customError(400, "email and password required");
    }

    // find email exist in database
    const user = await findUserByProperty("email", email);
    if (!user) {
      throw customError(400, "invalid email and password");
    }

    // password match for user
    const match = await bcrypt.compare(password, user.password);
    if (!match) throw customError(400, "invalid user email and password");

    // make sure email address is exist and create jwt token
    const token = createToken({ _id: user._id, email: user.email });

    const response = {
      _id: user._id,
      email: user.email,
      name: user.name,
    };

    return res.status(200).json({
      message: "success",
      token,
      data: response,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login };
