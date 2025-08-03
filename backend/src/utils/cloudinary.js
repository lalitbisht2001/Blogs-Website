require('dotenv').config();  

const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const fs = require('fs');

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: 'blog_covers',
        allowed_formats: ['jpg', 'png', 'jpeg', 'webp'],
        transformation: [{ width: 800, crop: "limit" }],
    },
});

const uploadSingleImage = async (path) => {
    if (!path) return null;

    const isLocalFile = !path.startsWith('http'); 

    try {
        const response = await cloudinary.uploader.upload(path, { resource_type: "auto" });

        if (isLocalFile && fs.existsSync(path)) {
            fs.unlinkSync(path); 
        }

        return response;
    } catch (error) {
        if (isLocalFile && fs.existsSync(path)) {
            fs.unlinkSync(path);
        }

        console.error("Error uploading image to Cloudinary:", error);
        throw new Error("Server Error");
    }
};


module.exports = {
    cloudinary,
    storage,
    uploadSingleImage,
};
