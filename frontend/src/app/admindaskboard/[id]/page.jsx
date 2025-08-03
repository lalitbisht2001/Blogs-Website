"use client";

import React, { useEffect, useState } from 'react';
import style from "./blogstyle.module.css";
import axios from 'axios';
import { useParams, useRouter } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faHeart as solidHeart, faComment as solidComment } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '@/context/UserContext';
import Comment from '@/app/blog/[id]/comment';

const Page = () => {
    const [isDetail, setIsDetail] = useState(null);
    const [taggedUsers, setTaggedUsers] = useState([]);
    const { isUserData } = useAuth();
    const params = useParams();
    const blogId = params?.id;
    const router = useRouter();

    useEffect(() => {
        if (!blogId) return;

        async function getBlog() {
            try {
                const res = await axios.get('http://localhost:3050/api/post/getblogId', {
                    params: { _id: blogId }
                });
                const blog = res.data.blog;
                setIsDetail(blog);

                if (blog.tags && blog.tags.length > 0) {
                    const userPromises = blog.tags.map(async (userId) => {
                        const userRes = await axios.get('http://localhost:3050/api/blog/getuserbyId', {
                            params: { _id: userId }
                        });
                        return userRes.data.user; 
                    });

                    const users = await Promise.all(userPromises);
                    setTaggedUsers(users);
                }
            } catch (err) {
                console.log("Error fetching blog or tagged users:", err);
            }
        }

        getBlog();
    }, [blogId]);

    return (
        <div className={style.main}>
            <div className={style.navbar}>
                <button onClick={() => router.back()} className={style.back_btn}>
                    <FontAwesomeIcon icon={faArrowLeft} /> Back
                </button>
            </div>
            <div className={style.container}>
                {isDetail ? (
                    <>
                        <h1 className={style.title}>{isDetail.title}</h1>
                        <img src={isDetail.cover_image} alt="Cover" className={style.img} />

                        <div className={style.input_div}>
                            <div className={style.author}>
                                <b>Written By</b>
                                <p style={{ color: "orange" }}>{isUserData?.name}</p>
                            </div>
                            <div className={style.like_comment}>
                                <FontAwesomeIcon icon={solidHeart} className={style.icon} />
                                <p>{isDetail.likes.length}</p>
                            </div>
                            <div className={style.like_comment}>
                                <FontAwesomeIcon icon={solidComment} className={style.icon} />
                                <p>{isDetail.comments.length}</p>
                            </div>
                        </div>

                        <div className={style.input_div}>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', textAlign: "left" }}>
                                <b>Tagged Users</b>
                                {taggedUsers.map((user, index) => (
                                    <span key={user._id || index}  className={style.tags_value}>
                                        {user.name}
                                    </span>
                                ))}
                            </div>
                            <p style={{ fontStyle: 'italic', color: '#777', marginTop: '1rem' }}>
                                Posted on {new Date(isDetail.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                        <p className={style.desp}>{isDetail.content}</p>
                        <Comment blog_Id={blogId}/>
                    </>
                ) : (
                    <p>Loading...</p>
                )}
            </div>
        </div>
    );
};

export default Page;
