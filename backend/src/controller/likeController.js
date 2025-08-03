const Blog = require("../models/blogPost");

exports.like = async (req, res) => {
    const { blogId } = req.query;
    const { userId } = req.body;

    try {
        const blog = await Blog.findById(blogId);
        if (!blog) return res.status(404).json({ message: "Blog not found!" });

        const alreadyLiked = blog.likes.includes(userId);

        if (alreadyLiked) {
            blog.likes = blog.likes.filter(id => id.toString() !== userId.toString());
        } else {
            blog.likes.push(userId);
        }

        await blog.save();

        return res.status(200).json({
            liked: !alreadyLiked,
            likeCount: blog.likes.length,
        });
    } catch (err) {
        console.error("Like error:", err);
        return res.status(500).json({ message: "Server Error!" });
    }
};

exports.checkLikeStatus = async (req, res) => {
    const { blogId, userId } = req.query;

    try {
        const blog = await Blog.findById(blogId);
        if (!blog) return res.status(404).json({ message: "Blog not found!" });

        const liked = blog.likes.includes(userId);

        return res.status(200).json({
            liked,
            likeCount: blog.likes.length,
        });
    } catch (err) {
        console.error("Check like error:", err);
        return res.status(500).json({ message: "Server Error!" });
    }
};
