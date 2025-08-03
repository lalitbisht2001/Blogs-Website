const express = require("express");
const { createBlog, searchTagUsers, getBlogbyUserId, getBlogbyId, getBlogsByAccess } = require("../controller/blogController");
const router = express.Router();
const upload = require("../utils/uploads");
router.post('/create', upload.single('cover_image'), createBlog);
router.get("/searchUser", searchTagUsers);
router.get("/getbyuserId", getBlogbyUserId);
router.get("/getblogId", getBlogbyId);
router.get("/getAllBlogs", getBlogsByAccess);

module.exports = router