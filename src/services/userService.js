const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;
const SALT_ROUNDS = 10;

exports.list = async () => {
  return User.find().select("-passwordHash");
};

exports.get = async (id) => {
  return User.findById(id).select("-passwordHash");
};

exports.register = async ({ email, password, name }) => {
  // Check if user already exists
  const existing = await User.findOne({ email });
  if (existing) {
    throw new Error("User with this email already exists");
  }

  // Hash the password
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  // Create and save the user
  const user = new User({
    email,
    name: name || "",
    passwordHash: hashedPassword,
  });

  await user.save();

  // Return user without password hash
  return { ...user.toObject(), passwordHash: undefined };
};

exports.login = async (email, password) => {
  // Find user
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("Invalid email or password");
  }

  // Check password
  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  // Generate JWT
  const token = jwt.sign({ id: user._id }, JWT_SECRET, {
    expiresIn: "7d",
  });

  return {
    token,
    user: {
      _id: user._id,
      email: user.email,
      name: user.name,
    },
  };
};

exports.update = async (id, updates) => {
  const user = await User.findByIdAndUpdate(id, updates, {
    new: true,
  }).select("-passwordHash");

  if (!user) {
    throw new Error("User not found");
  }

  return { ...user.toObject(), passwordHash: undefined };
};

exports.delete = async (id) => {
  const result = await User.findByIdAndDelete(id);
  return result ? true : false;
};
