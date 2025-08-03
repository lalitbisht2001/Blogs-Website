const Blog = require("../models/blogPost");
const User = require("../models/User");
const { uploadSingleImage } = require("../utils/cloudinary");

exports.createBlog = async (req, res) => {
    try {
        const {
            title,
            content,
            author,
            tags,
            category,
            accessToWatch,
            bonus_point,
            status,
        } = req.body;

        let cover_image = "";
        if (req.file?.path) {
            const uploadProfile = await uploadSingleImage(req.file.path);
            if (uploadProfile?.secure_url) {
                cover_image = uploadProfile.secure_url;
            }
        }

        if (!title || !content || !author || bonus_point === undefined) {
            return res.status(400).json({ message: "Required Fields Data is Missing" });
        }

        const parsedBonus = Number(bonus_point);
        if (isNaN(parsedBonus)) {
            return res.status(400).json({ message: "bonus_point must be a valid number" });
        }

        const Blogcreate = await Blog.create({
            title,
            cover_image,
            content,
            author,
            tags: typeof tags === "string" ? JSON.parse(tags) : tags,
            category,
            accessToWatch,
            bonus_point: parsedBonus,
            status: status || "draft",
        });

        const findUser = await User.findById(author);
        if (!findUser) {
            return res.status(404).json({ message: "User not found!" });
        }

        findUser.blog_post.push(Blogcreate._id);
        findUser.bonus_point += parsedBonus;
        await findUser.save();

        return res.status(201).json({
            message: "Blog Post Successfully Created!",
            blog: Blogcreate,
        });

    } catch (err) {
        console.error("Full Server Error:", err);
        return res.status(500).json({ message: "Server Error!" });
    }
};


exports.searchTagUsers = async (req, res) => {
    try {
        const { query } = req.query;

        if (!query || query.trim() === "") {
            return res.status(400).json({ message: "Query parameter is missing or empty" });
        }

        const users = await User.find({
            name: { $regex: query, $options: "i" }
        }).select("name _id");

        return res.status(200).json({ users });
    } catch (error) {
        console.error("Search failed:", error.message);
        return res.status(500).json({ message: "Server Error!" });
    }
};

exports.getBlogbyUserId = async (req, res) => {
    try {
        const { _id } = req.query;

        const findUser = await User.findById(_id).populate("blog_post");
        if (!findUser) {
            return res.status(404).json({ message: "User not found" });
        }

        if (findUser.blog_post.length === 0) {
            return res.status(404).json({ message: "No blogs found for this user" });
        }

        return res.status(200).json({ blogs: findUser.blog_post });
    } catch (err) {
        console.error("Error fetching blogs:", err);
        return res.status(500).json({ message: "Server Error!" });
    }
};


exports.getBlogbyId = async (req, res) => {
    try {
        const { _id } = req.query;

        const findBlog = await Blog.findOne({ _id }).populate("author");

        if (!findBlog) {
            return res.status(404).json({ message: "No Blogs found" });
        }

        return res.status(200).json({ blog: findBlog });
    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Server Error!" });
    }
};

exports.getBlogsByAccess = async (req, res) => {
    try {
        const userId = req.query.userId;

        const allBlogs = await Blog.find({
            $or: [
                { accessToWatch: "public" },
                { accessToWatch: "private", author: userId },
                { accessToWatch: "subscribers" }
            ]
        }).populate("author");

        if (!allBlogs.length) {
            return res.status(404).json({ message: "No blogs available" });
        }

        return res.status(200).json({ blog: allBlogs });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Server Error!" });
    }
};
