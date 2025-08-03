"use client"

import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import style from "./style.module.css";
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faHeart as solidHeart, faComment as solidComment } from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '@/context/UserContext';
import Like from './like';
import Comment from './comment';
import { FaBookmark, FaRegBookmark } from 'react-icons/fa';
import useCart from '@/customHook/useCart';

const page = () => {
    const [isDetail, setIsDetail] = useState(null);
    const [taggedUsers, setTaggedUsers] = useState([]);
    const { isUserData } = useAuth();
    const router = useRouter();
    const params = useParams();
    const blogId = params?.id;
    console.log(blogId);
    const { isInCart, toggleCart, } = useCart();
    const [commentCount, setCommentCount] = useState(0);

    useEffect(() => {
        async function fetchDetail() {
            const res = await axios.get('http://localhost:3050/api/post/getblogId', {
                params: { _id: blogId }
            });
            const blog = res.data.blog;
            setIsDetail(blog);
            setCommentCount(blog.comments.length);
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
        }
        fetchDetail();
    }, [blogId, commentCount])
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
                                <p style={{ color: "orange" }}>{isDetail.author?.name}</p>
                            </div>
                            <div className={style.responsive_div}>
                                <div className={style.like_comment}>
                                    <Like blog_Id={blogId} />
                                </div>
                                <div className={style.like_comment}>
                                    <FontAwesomeIcon icon={solidComment} className={style.icon} />
                                    <p>{commentCount}</p>
                                </div>
                                <div className={style.like_comment}>
                                    {isInCart(isDetail._id) ? (
                                        <FaBookmark
                                            className="text-blue-500 text-xl cursor-pointer"
                                            onClick={() => toggleCart(isDetail)}
                                        />
                                    ) : (
                                        <FaRegBookmark
                                            className="text-gray-500 text-xl cursor-pointer"
                                            onClick={() => toggleCart(isDetail)}
                                        />
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className={style.input_div}>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', textAlign: "left" }}>
                                <b>Tagged Users</b>
                                {taggedUsers.map((user, index) => (
                                    <span key={user._id || index} className={style.tags_value}>
                                        {user.name}
                                    </span>
                                ))}
                            </div>
                            <p style={{ fontStyle: 'italic', color: '#777', marginTop: '1rem' }}>
                                Posted on {new Date(isDetail.createdAt).toLocaleDateString()}
                            </p>
                        </div>
                        <p className={style.desp}>{isDetail.content}</p>
                        <Comment blog_Id={blogId} onCommentChange={() => setCommentCount(prev => prev + 1)} />
                    </>
                ) : (
                    <p>Loading...</p>
                )}
            </div>
        </div>
    )
}

export default page
