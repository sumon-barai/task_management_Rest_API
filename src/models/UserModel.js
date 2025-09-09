const { Schema, model } = require("mongoose");
const bcrypt = require("bcrypt");
const dataSchema = new Schema(
  {
    email: {
      type: String,
      required: [true, "email is required"],
      unique: true,
    },

    name: {
      type: String,
      required: [true, "name is required"],
    },

    password: {
      type: String,
      required: [true, "password is required"],
      set: (v) => {
        return bcrypt.hashSync(v, bcrypt.genSaltSync(10));
      },
    },
  },
  { timestamps: true, versionKey: false }
);

const UserModel = model("User", dataSchema);
module.exports = UserModel;
