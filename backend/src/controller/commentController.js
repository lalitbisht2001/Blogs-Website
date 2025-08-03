const Blog = require("../models/blogPost");
const Comment = require("../models/commentModel");

exports.comment = async (req, res) => {
    const { blogId, text, userId } = req.body;

    try {
        const findBlog = await Blog.findById(blogId);
        if (!findBlog) {
            return res.status(404).json({ message: "Blog not found!" });
        }

        const createComment = await Comment.create({
            user: userId,
            blog: blogId,
            text,
        });

        findBlog.comments.push(createComment._id);
        await findBlog.save();

        return res.status(200).json({
            message: "Comment Successfully Created!",
            comment: createComment,
            commentCount: findBlog.comments.length,
        });
    } catch (err) {
        console.error("Comment error:", err);
        return res.status(500).json({ message: "Server Error!" });
    }
};




exports.getCommentByBlog = async (req, res) => {
    const { blogId } = req.query;

    try {
        const findBlog = await Blog.findById(blogId);
        if (!findBlog) {
            return res.status(404).json({ message: "Blog not found!" });
        }

        const comments = await Comment.find({ blog: blogId })
            .populate("user", "name profile") 
            .sort({ createdAt: -1 }); 

        return res.status(200).json({ comments });
    } catch (err) {
        console.error("Error fetching comments:", err);
        return res.status(500).json({ message: "Server Error" });
    }
};
