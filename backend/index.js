const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const user_router = require("./src/routes/userRoute");
const blog_router = require("./src/routes/blogRoute");
const likeComment_router = require("./src/routes/like&commentRoute");
dotenv.config();

const app = express();

// ✅ Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Routes
app.use("/api/blog", user_router);
app.use("/api/post", blog_router);
app.use("/api/likeComment", likeComment_router);


// ✅ Server Listen
const PORT = process.env.PORT || 3050;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log("Connecting to:", process.env.MONGO_URL);

});

const mongoose = require('mongoose');
const blogPost = require("./src/models/blogPost");
require('dotenv').config();

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch((err) => console.error('❌ MongoDB Connection Error:', err));
