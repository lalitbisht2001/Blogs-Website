const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { uploadSingleImage } = require("../utils/cloudinary");

const JWT_TOKEN = process.env.JWT_TOKEN || "your_jwt_secret";

exports.Signup = async (req, res) => {
    try {
        const { email, name, password } = req.body;

        if (!email || !name || !password) {
            return res.status(400).json({ error: "All fields are required." });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ error: "User already exists with this email." });
        }

        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);
        const createUser = await User.create({
            name,
            email,
            password: hash,
        });

        const token = jwt.sign({ id: createUser._id, email: createUser.email }, JWT_TOKEN, { expiresIn: '7d' });

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.status(201).json({
            message: "User created successfully",
            user: {
                id: createUser._id,
                name: createUser.name,
                email: createUser.email,
            },
            token,
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
};

exports.UserLogin = async (req, res) => {
    const { email, password } = req.body;

    try {
        const isFindUser = await User.findOne({ email });

        if (!isFindUser) {
            return res.status(404).send({ message: "User does not exist" });
        }

        const isValidPassword = await bcrypt.compare(password, isFindUser.password);

        if (!isValidPassword) {
            return res.status(401).send({ message: "Password is invalid or wrong" });
        }

        const { password: _, ...userWithoutPassword } = isFindUser._doc;

        return res.status(200).send({
            message: "User login successful",
            user: userWithoutPassword
        });

    } catch (err) {
        console.error("Login Error:", err);
        res.status(500).send({ message: "Server Error" });
    }
};

exports.getUserbyId = async (req, res) => {
    try {
        const { _id } = req.query;
        const findUser = await User.findById(_id);
        if (!findUser) {
            return res.status(404).json({ message: "User Not Found!" });
        }
        return res.status(202).json({ user: findUser });
    }
    catch (err) {
        return res.status(500).json({ message: "Server Invalid!" });
    }
}

exports.getEditById = async (req, res) => {
    try {
        let { name, user_name, phone_number, email, gender, address, bio, profession } = req.body;
        const { user_id } = req.query;

        let updated_obj = {};
        if (name) updated_obj.name = name;
        if (user_name) updated_obj.user_name = user_name;
        if (phone_number) updated_obj.phone_number = phone_number;
        if (email) updated_obj.email = email;
        if (gender) updated_obj.gender = gender;
        if (address) updated_obj.address = address;
        if (bio) updated_obj.bio = bio;
        if (profession) updated_obj.profession = profession;
        console.log("Files:", req.files);
        if (req.files) {
            if (req.files.profile) {
                const uploadProfile = await uploadSingleImage(req.files.profile[0]?.path);
                if (uploadProfile) {
                    updated_obj.profile = uploadProfile.secure_url;
                }
            }
            if (req.files.profile_cover_image) {
                const uploadcoverimage = await uploadSingleImage(req.files.profile_cover_image[0]?.path);
                if (uploadcoverimage) {
                    updated_obj.profile_cover_image = uploadcoverimage.secure_url;
                }
            }
        }
        const update_user = await User.findByIdAndUpdate(user_id, updated_obj, {
            new: true,
            runValidators: true,
        })
        if (!update_user) {
            return res.status(200).json({ message: "User not found" });
        }
        return res.status(200).json({ message: "User updated successfully!", update_user });
    } catch (error) {
        console.error("Update error:", error.message);
        return res.status(500).json({
            message: "Server Error",
            error: error.message,
        });
    }
};



exports.getAllUser = async (req, res) => {
    try {
        const fetchUser = await User.find().select('-password');

        if (!fetchUser || fetchUser.length === 0) {
            return res.status(404).json({ message: " No User Exist!" });
        }

        return res.status(200).json({ users: fetchUser });
    }
    catch (err) {
        return res.status(500).json({ message: "Server Error!" });
    }
}

exports.follow = async (req, res) => {
    const { userId, otherId } = req.body;

    try {
        const user = await User.findById(userId);
        const otherUser = await User.findById(otherId);

        if (!user || !otherUser) {
            return res.status(404).json({ message: "User not found!" });
        }

        const alreadyFollowing = user.following.includes(otherId);
        if (alreadyFollowing) {
            return res.status(202).json({ message: "User already followed" });
        }

        user.following.push(otherId);
        otherUser.follower.push(userId);

        await user.save();
        await otherUser.save();

        return res.status(200).json({ message: "Followed successfully" });
    } catch (err) {
        console.error("Follow Error:", err);
        return res.status(500).json({ message: "Server error!" });
    }
};

exports.unfollow = async (req, res) => {
    const { userId, otherId } = req.body;

    try {
        const user = await User.findById(userId);
        const otherUser = await User.findById(otherId);

        if (!user || !otherUser) {
            return res.status(404).json({ message: "User not found!" });
        }

        user.following = user.following.filter(id => id.toString() !== otherId);
        otherUser.follower = otherUser.follower.filter(id => id.toString() !== userId);

        await user.save();
        await otherUser.save();

        return res.status(200).json({ message: "Unfollowed successfully" });
    } catch (err) {
        console.error("Unfollow Error:", err);
        return res.status(500).json({ message: "Server error!" });
    }
};
