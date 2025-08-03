"use client"
import { useAuth } from '@/context/UserContext';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import style from "./blog.module.css";
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faHeart as solidHeart, faComment as solidComment } from '@fortawesome/free-solid-svg-icons';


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
const Blog = () => {

    const [isFetchData, setIsFetchData] = useState(null);
    const [isError, setIsError] = useState(null);
    const [searchTitle, setSearchTitle] = useState("");
    const [searchCategory, setSearchCategory] = useState("");
    const { isUserData } = useAuth();
    const router = useRouter();

    useEffect(() => {
        async function FetchDetail() {
            try {
                const res = await axios.get('http://localhost:3050/api/post/getAllBlogs', {
                    params: { userId: isUserData?._id || "" }
                });
                setIsFetchData(res.data.blog);
            } catch (err) {
                if (err.response?.status === 404) {
                    setIsError(err.response.status);
                } else {
                    setIsError("Network error or server is unreachable.");
                }
                setIsFetchData([]);
            }
        }

        if (isUserData?._id) {
            FetchDetail();
        }
    }, [isUserData]);

    const filteredData = isFetchData
        ? isFetchData.filter((blog) => {
            const matchesTitle = searchTitle
                ? blog.title.toLowerCase().includes(searchTitle.toLowerCase())
                : true;
            const matchesCategory = searchCategory
                ? blog.category === searchCategory
                : true;
            return matchesTitle && matchesCategory;
        })
        : [];

    return (
        <div className={style.main}>
            <div className={style.upper_container}>
                <input
                    type='text'
                    placeholder='Enter the Title Name'
                    className={style.input}
                    value={searchTitle}
                    onChange={(e) => setSearchTitle(e.target.value)}
                />

                <select
                    name="category"
                    value={searchCategory}
                    onChange={(e) => setSearchCategory(e.target.value)}
                    className={style.select}
                >
                    <option value="">Select the Category</option>
                    {blogCategories.map((name, index) => (
                        <option value={name} key={index}>
                            {name}
                        </option>
                    ))}
                </select>
            </div>
            {
                isError ? (
                    <div className={style.error}>
                        <p>{isError}</p>
                    </div>
                ) : (
                    <div className={style.container}>
                        {
                            isFetchData && filteredData.map((blog) => (
                                <div key={blog._id} className={style.box}>
                                    <img
                                        src={blog.cover_image}
                                        alt={blog.title}
                                        className={style.img}
                                    />
                                    <div className={style.info_container}>
                                        <div className={style.info_box}>
                                            <p className={style.name}>Title</p>
                                            <p className={style.value}>{blog.title}</p>
                                        </div>
                                        <div className={style.info_box}>
                                            <p className={style.name}>Category</p>
                                            <p className={style.value}>{blog.category}</p>
                                        </div>
                                        <div className={style.like_comment}>
                                            <div className={style.lc_div}>
                                                <FontAwesomeIcon icon={solidHeart} className={style.icon} />
                                                <p className={style.value}>{blog.likes.length}</p>
                                            </div>
                                            <div className={style.lc_div}>
                                                <FontAwesomeIcon icon={solidComment} className={style.icon} />
                                                <p>{blog.comments.length}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className={style.btn_container}>
                                        <button className={style.btn} onClick={() => router.push(`/blog/${blog._id}`)}>Watch</button>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                )
            }
        </div >
    )
}

export default Blog
