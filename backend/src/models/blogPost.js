const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        cover_image: {
            type: String,
            default: "",
        },
        content: {
            type: String,
            required: true,
            trim: true,
        },
        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        tags: {
            type: [String],
            default: [],
        },
        category: {
            type: String,
            default: "General",
        },
        views: {
            type: Number,
            default: 0,
        },
        likes: {
            type: [mongoose.Schema.Types.ObjectId],
            ref: "User",
            default: [],
        },
        bonus_point: {
            type: Number,
            default: 0,
            required: true,
        },
        status: {
            type: String,
            enum: ["draft", "published"],
            default: "draft"
        },
        comments: {
            type: [mongoose.Schema.Types.ObjectId],
            ref: "User",
            default: [],
        },
        accessToWatch: {
            type: String,
            enum: ["public", "private", "subscribers"],
            default: "public",
            description: "Controls who can view this blog post",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Blog", blogSchema);
