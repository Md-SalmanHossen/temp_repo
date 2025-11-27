import authConfigs from "../config/auth.config.js";
import User from "../models/user.models.js";
import bcrypt from "bcrypt";
const userRegister = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.create({ email, password });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error,
    });
  }
};

const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "Failed to login" });
    }

    const isMatched = await bcrypt.compare(password, user.password);
    console.log(isMatched);

    if (!isMatched) {
      return res
        .status(404)
        .json({ success: false, message: "Failed to login" });
    } else {
      const token = authConfigs.encodeToken(user.email, user._id.toString());

      res.cookie("user-token", token);
      res.status(200).json({
        success: true,
        message: "Successfully loggedin",
        user: {
          id: user._id,
          email: user.email,
        },
        token: token,
      });
    }
  } catch (error) {
    res.status(200).json({
      success: false,
      error: error.toString(),
      message: "Something went wrong.",
    });
  }
};

const userControllers = { userRegister, userLogin };

export default userControllers;
