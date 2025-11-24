import User from "../models/userModels.js";
import bcrypt from "bcrypt";

// VIEW ONE
async function ViewOneUser(req, res) {
    try {
        const user = await User.findById(req.params.id);

        if (!user) return res.status(404).json({ message: "User not found" });

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// VIEW ALL
async function ViewAllUsers(req, res) {
    try {
        const users = await User.find().sort({ createdAt: -1 });

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// UPDATE
async function UpdateUser(req, res) {
    try {
// check if req.body is a file
  const updates={...req.body}; 
  if (req.file){
    updates.profilepic=req.file.path;
  }

 

        const user = await User.findByIdAndUpdate(
            req.params.id,
            updates,
            { new: true, runValidators: true }
        );

        if (!user) return res.status(404).json({ message: "User not found" });

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// DELETE
async function DeleteUser(req, res) {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) return res.status(404).json({ message: "User not found" });

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export { ViewOneUser, ViewAllUsers, UpdateUser, DeleteUser };