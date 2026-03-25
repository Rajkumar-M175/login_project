import User from "../models/User.js";
import { hashPassword, comparePassword } from "../utils/passwordUtil.js";
import { generateToken } from "../utils/tokenUtil.js";

/* REGISTER */
export const register = async (req, res) => {
  try {
    const { name, address, mobileNumber, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const hashedPassword = await hashPassword(password);

    const isFirstUser = (await User.countDocuments()) === 0;
    const userRole = isFirstUser ? "admin" : "employee";

    const user = await User.create({
      name,
      address,
      mobileNumber,
      email,
      password: hashedPassword,
      role: userRole,
    });

    res.status(201).json({ msg: "User registered successfully", user });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

/* LOGIN */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const token = generateToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true in production (https)
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      msg: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

/* LOGOUT */
export const logout = (req, res) => {
  res.clearCookie("token");
  res.json({ msg: "Logged out successfully" });
};
/* GET CURRENT USER */
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");
    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }
    res.json({ user });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
