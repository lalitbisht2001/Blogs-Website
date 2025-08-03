const express = require("express");
const { like, checkLikeStatus } = require("../controller/likeController");
const { comment , getCommentByBlog} = require("../controller/commentController");
const router = express.Router();

router.post("/like", like);
router.get("/check-like", checkLikeStatus);
router.post("/comment", comment);
router.get("/get-comments", getCommentByBlog);

module.exports = router;
