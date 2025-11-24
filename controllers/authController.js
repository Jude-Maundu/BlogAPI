import User from "../models/userModels.js";
import bcrypt from "bcrypt";

// REGISTER
async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword,
            profilepic: null
        });

        const { password: pw, ...safeData } = newUser._doc;

        return res.status(201).json(safeData);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

// LOGIN
async function login(req, res) {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "Invalid credentials" });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(404).json({ message: "Invalid credentials" });

        const { password: pw, ...safeData } = user._doc;

        res.status(200).json(safeData);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}



export { register, login};
