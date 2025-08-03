const express = require("express");
const { Signup, UserLogin, getUserbyId, getEditById, follow, getAllUser, unfollow } = require("../controller/userController");
const upload = require("../utils/uploads");
const router = express.Router();

router.post("/signup", Signup);
router.post("/signin", UserLogin);
router.get("/getuserbyId", getUserbyId);
router.post(
    "/getEditById",
    upload.fields([
        { name: "profile", maxCount: 1 },
        { name: "profile_cover_image", maxCount: 1 },
    ])
    ,
    getEditById
);
router.get("/getalluser", getAllUser);
router.post("/follow", follow);
router.post('/unfollow', unfollow);

module.exports = router;
