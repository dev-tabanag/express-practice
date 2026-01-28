import {
  register as registerService,
  getAllUsersService,
  loginService,
} from "../services/user.service.js";
import jwt from "jsonwebtoken";

//Post /api/login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: "Email and password are required.",
      });
    }

    const user = await loginService(email, password);
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "8h" },
    );

    res.status(200).json({
      success: true,
      message: "Login Successful",
      data: {
        user,
        token,
      },
    });
  } catch (err) {
    if (err.message === "Invalid email or password") {
      return res.status(401).json({
        success: false,
        error: err.message,
      });
    }

    console.error("Login error:", err);
    res.status(500).json({
      success: false,
      error: "Login failed. Please try again.",
    });
  }
};

// POST /api/register
export const register = async (req, res) => {
  try {
    const { firstName, lastName, email, password, age } = req.body;

    const newUser = await registerService({
      firstName,
      lastName,
      email,
      password,
      age,
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: newUser,
    });
  } catch (err) {
    if (err.message === "Email already exists") {
      return res.status(409).json({
        success: false,
        error: err.message,
      });
    }

    if (
      err.message.includes("required") ||
      err.message.includes("Invalid") ||
      err.message.includes("Password")
    ) {
      return res.status(400).json({
        success: false,
        error: err.message,
      });
    }

    console.error("Registration error:", err);
    res.status(500).json({
      success: false,
      error: "Registration failed. Please try again.",
    });
  }
};

// POST /api/getUsers
export const getAllUsers = async (req, res) => {
  try {
    const users = await getAllUsersService();

    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (err) {
    console.error("Get users error:", err);
    res.status(500).json({
      success: false,
      error: "Failed to fetch users",
    });
  }
};
