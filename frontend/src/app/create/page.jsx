"use client"

import React, { useEffect, useState } from 'react';
import style from './create.module.css';
import Image from 'next/image';
import axios from 'axios';
import Search_Tags from './Search_Tags';
import { useAuth } from '@/context/UserContext';

const blogCategories = [
    'Technology', 'Programming', 'Web Development', 'Mobile Development',
    'Data Science', 'Machine Learning / AI', 'Design & UI/UX', 'Productivity',
    'Education', 'Career & Jobs', 'Personal Growth', 'Finance & Investment',
    'Marketing & SEO', 'Health & Wellness', 'Lifestyle', 'Travel', 'Food & Recipes',
    'Fitness', 'Photography', 'Books & Reviews', 'Gaming', 'Science', 'Fashion',
    'Parenting', 'News & Trends', 'Startups', 'Business & Entrepreneurship',
    'Crypto & Blockchain', 'Spirituality', 'Politics', 'Sports', 'Entertainment',
    'Movies & TV Shows', 'Music', 'Relationships', 'Environment', 'DIY & Crafts',
    'History', 'Art & Culture'
];

const Create = () => {
    const { isUserData } = useAuth();
    const [isInput, setIsInput] = useState({
        title: '',
        content: '',
        author: '',
        tags: [],
        category: '',
        bonus_point: 0,
        accessToWatch: '',
        status: '',
    });

    const [previewImage, setPreviewImage] = useState('');
    const [coverFile, setCoverFile] = useState(null);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setIsInput((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setCoverFile(file);
            const imageURL = URL.createObjectURL(file);
            setPreviewImage(imageURL);
        }
    };
    useEffect(() => {
        if (isUserData?._id) {
            setIsInput((prev) => ({ ...prev, author: isUserData._id }));
        }
    }, [isUserData]);
    const handleDraft = async () => {
        let bonusPoint = Math.floor(Math.random() * (100 - 50 + 1)) + 50;

        const formData = new FormData();
        formData.append('title', isInput.title);
        formData.append('content', isInput.content);
        formData.append('author', isInput.author);
        formData.append('tags', JSON.stringify(isInput.tags));
        formData.append('category', isInput.category);
        formData.append('bonus_point', bonusPoint);
        formData.append('accessToWatch', isInput.accessToWatch);
        formData.append('status', 'draft');
        if (coverFile) formData.append('cover_image', coverFile);

        try {
            const res = await axios.post("http://localhost:3050/api/post/create", formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            });
            console.log('Draft Saved:', res.data);
            setIsInput({
                title: '',
                content: '',
                author: '',
                tags: [],
                category: '',
                bonus_point: 0,
                accessToWatch: '',
                status: '',
            });
        } catch (err) {
            console.error('Error saving draft:', err);
        }
    };

    

    const handleSubmit = async (e) => {
        e.preventDefault();
        let bonusPoint = Math.floor(Math.random() * (100 - 50 + 1)) + 50;
        setIsInput((prev) => ({
            ...prev,
            bonus_point: bonusPoint,
            status: 'published',
        }));

        const formData = new FormData();
        formData.append('title', isInput.title);
        formData.append('content', isInput.content);
        formData.append('author', isInput.author);
        formData.append('tags', JSON.stringify(isInput.tags));
        formData.append('category', isInput.category);
        formData.append('bonus_point', bonusPoint);
        formData.append('accessToWatch', isInput.accessToWatch);
        formData.append('status', isInput.status);
        if (coverFile) formData.append('cover_image', coverFile);

        try {
            const res = await axios.post("http://localhost:3050/api/post/create", formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            });
            console.log('Blog Created:', res.data);
            setIsInput({
                title: '',
                content: '',
                author: '',
                tags: [],
                category: '',
                bonus_point: 0,
                accessToWatch: '',
                status: '',
            })
            setPreviewImage("");
        } catch (err) {
            console.error('Error creating blog:', err);
        }
    };

    return (
        <div className={style.main}>
            <h1 className={style.heading}>Craft Your Story</h1>
            <form onSubmit={handleSubmit} method="POST" className={style.form}>
                <div className={style.image}>
                    {previewImage ? (
                        <Image
                            src={previewImage}
                            width={400}
                            height={250}
                            className={style.img}
                            alt="Cover Preview"
                        />
                    ) : (
                        <label className={style.uploadLabel}>
                            <input
                                type="file"
                                accept="image/*"
                                style={{ display: 'none' }}
                                onChange={handleImageChange}
                            />
                            <div className={style.uploadBox}>Select Cover Image</div>
                        </label>
                    )}
                </div>
                <div className={style.form_info_div}>
                    <div>
                        <input
                            type="text"
                            name="title"
                            className={style.input}
                            placeholder="Enter the Title"
                            value={isInput.title}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <textarea
                            name="content"
                            className={style.textarea}
                            placeholder="Enter the Description"
                            value={isInput.content}
                            onChange={handleChange}
                        ></textarea>
                    </div>
                    <div className={style.select_div}>
                        <select
                            name="category"
                            value={isInput.category}
                            onChange={handleChange}
                            className={style.select}
                        >
                            <option value="">Select the Category</option>
                            {blogCategories.map((name, index) => (
                                <option value={name} key={index}>
                                    {name}
                                </option>
                            ))}
                        </select>
                        <select
                            name="accessToWatch"
                            value={isInput.accessToWatch}
                            onChange={handleChange}
                            className={style.select}
                        >
                            <option value="">Select Accessibility</option>
                            <option value="public">Public</option>
                            <option value="private">Private</option>
                            <option value="subscribers">Subscribers</option>
                        </select>
                    </div>
                    <Search_Tags isInput={isInput} setIsInput={setIsInput} />
                    <div className={style.buttonGroup}>
                        <button type="button" onClick={handleDraft} className={style.draftBtn}>
                            Save as Draft
                        </button>
                        <button type="submit" className={style.publishBtn}>
                            Publish
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default Create;
