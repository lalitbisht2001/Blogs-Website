"use client";
import { useAuth } from '@/context/UserContext';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import style from "./admindaskboard.module.css";
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const Admindaskboard = () => {
    const [isBlog, setIsBlog] = useState(null);
    const [errorMsg, setErrorMsg] = useState(""); 
    const { isUserData } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isUserData?._id) return;

        async function fetchBlogs() {
            try {
                const res = await axios.get("http://localhost:3050/api/post/getbyuserId", {
                    params: { _id: isUserData._id }
                });
                setIsBlog(res.data.blogs);
                setErrorMsg("");
            } catch (error) {
                if (error.response) {
                    const status = error.response.status;
                    if (status === 404) {
                        setErrorMsg("No content found for this user.");
                    } else if (status === 500) {
                        setErrorMsg("Internal Server Error. Please try again later.");
                    } else {
                        setErrorMsg("An unexpected error occurred.");
                    }
                } else {
                    setErrorMsg("Network error or server is unreachable.");
                }
                setIsBlog([]); 
            }
        }

        fetchBlogs();
    }, [isUserData]);

    const handleBlog = (blogId) => {
        if (blogId) {
            router.push(`/admindaskboard/${blogId}`);
        }
    };

    return (
        <div className={style.main}>
            <h1 className={style.heading}>Blog</h1>
            <div className={style.container}>
                {errorMsg ? (
                    <p style={{ color: "red", fontWeight: "bold" }}>{errorMsg}</p>
                ) : isBlog && isBlog.length > 0 ? (
                    isBlog.map((blog) => (
                        <div key={blog._id} className={style.box}>
                            {blog.cover_image && (
                                <Image
                                    src={blog.cover_image}
                                    alt="Blog cover"
                                    width={1000}
                                    height={1000}
                                    priority
                                    className={style.img}
                                />
                            )}
                            <h2 className={style.title}>{blog.title}</h2>
                            <div className={style.btn_container}>
                                <p className={style.category}>📝 {blog.category}</p>
                                <button className={style.btn} onClick={() => handleBlog(blog._id)}>About</button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>Loading...</p>
                )}
            </div>
        </div>
    );
};

export default Admindaskboard;
