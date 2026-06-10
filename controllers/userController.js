import User from "../models/User.js";
import bcrypt from "bcryptjs";

// Get all users (Admin)
export const getUsers = async (
  req,
  res
) => {
  try {
    const users = await User.find()
      .select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Single User
export const getUserById = async (
  req,
  res
) => {
  try {
    const user =
      await User.findById(
        req.params.id
      ).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update User
export const updateUser =
  async (req, res) => {
    try {
      const user =
        await User.findById(
          req.params.id
        );

      if (!user) {
        return res
          .status(404)
          .json({
            message:
              "User not found",
          });
      }

      user.name =
        req.body.name ||
        user.name;

      user.email =
        req.body.email ||
        user.email;

      user.role =
        req.body.role ||
        user.role;

      // Update password
      if (req.body.password) {
        const salt =
          await bcrypt.genSalt(
            10
          );

        user.password =
          await bcrypt.hash(
            req.body.password,
            salt
          );
      }

      // Update image
      if (req.file) {
        user.profilePic =
          req.file.path;
      }

      const updatedUser =
        await user.save();

      res.json(updatedUser);
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };

// Delete User
export const deleteUser =
  async (req, res) => {
    try {
      const user =
        await User.findById(
          req.params.id
        );

      if (!user) {
        return res
          .status(404)
          .json({
            message:
              "User not found",
          });
      }

      await user.deleteOne();

      res.json({
        message:
          "User deleted successfully",
      });
    } catch (error) {
      res.status(500).json({
        message:
          error.message,
      });
    }
  };