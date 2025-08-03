const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        profile: {
            type: String,
            required: false,
        },
        profile_cover_image: {
            type: String,
            required: false,
        },
        user_name: {
            type: String,
            required: false,
            trim: true,
        },
        phone_number: {
            type: String,
            required: false,
        },
        email: {
            type: String,
            unique: true,
            required: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
        },
        password: {
            type: String,
            required: true,
        },
        gender: {
            type: String,
            required: false,
        },
        address: {
            type: String,
            required: false,
        },
        bio: {
            type: String,
            required: false,
        },
        profession: {
            type: String,
            required: false,
        },
        blog_post: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Blog",
            }
        ],
        bonus_point: {
            type: Number,
            default: 0,
        },
        bonus_redeem: {
            type: Number,
            default: 0,
        },
        follower: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            }
        ],
        following: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "User",
            }
        ]
    },
    {
        timestamps: { createdAt: 'created_on', updatedAt: 'updated_on' }
    }
);

UserSchema.index({ user_name: 1 });
UserSchema.index({ created_on: -1 });

module.exports = mongoose.model("User", UserSchema);
