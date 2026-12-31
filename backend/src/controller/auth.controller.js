const usermodel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const sanitizeUser = (user) => {
  if (!user) return null;
  const userData = user.toObject ? user.toObject() : { ...user };
  delete userData.password;
  return userData;
};

module.exports.registerUser = async (req, res) => {
  try {
    // Extract registration details from request body.
    const { userName, email, password, fullName, role } = req.body;

    // Check whether a user with the same email already exists.
    const isUserExists = await usermodel.findOne({ email }, { userName });

    if (isUserExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash the password before saving it to the database.
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the new user in the database.
    const user = await usermodel.create({
      userName,
      email,
      password: hashedPassword,
      fullName,
      role,
    });

    // Generate a JWT for the newly registered user.
    const token = jwt.sign(
      {
        id: user._id,
        userName: user.userName,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    // Set the token as an HttpOnly cookie for authentication.
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    // Return the created user data and token to the client.
    res.status(201).json({
      message: "User registered successfully",
      user: sanitizeUser(user),
      token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal error" });
  }
};

module.exports.loginUser = async (req, res) => {
  try {
    // Get login credentials from request body.
    const { userName, email, password } = req.body;

    // Find the user by either email or username and include password for comparison.
    const user = await usermodel
      .findOne({ $or: [{ email }, { userName }] })
      .select("+password");

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Verify the entered password against the stored hash.
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // Create a signed JWT for authenticated user sessions.
    const token = jwt.sign(
      {
        id: user._id,
        userName: user.userName,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    // Store the JWT in a secure cookie for future requests.
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    // Send user info and token back to the client on successful login.
    res.status(200).json({
      message: "User Login successfully",
      user: sanitizeUser(user),
      token,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal error" });
  }
};

module.exports.getCurrentUser = async (req, res) => {
  // Return the currently authenticated user attached by middleware.
  return res.status(200).json({
    message: "Current user fatched successfully",
    user: req.user,
  });
};

module.exports.logoutUser = async (req, res) => {
  try {
    // Clear the auth cookie to invalidate the user's session.
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    });

    return res.status(200).json({ message: "Logged out successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal error" });
  }
};
