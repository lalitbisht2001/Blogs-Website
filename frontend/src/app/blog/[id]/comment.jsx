"use client";

import { useAuth } from '@/context/UserContext';
import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react';
import moment from 'moment';
import style from "./comment.module.css";

const Comment = ({ blog_Id ,onCommentChange}) => {
    const { isUserData } = useAuth();
    const [isComment, setIsComment] = useState("");
    const [isLength, setIsLength] = useState(0);
    const [isAllComment, setIsAllComment] = useState([]);
    const textareaRef = useRef(null);

    const fetchComment = async () => {
        try {
            const res = await axios.post("http://localhost:3050/api/likeComment/comment", {
                text: isComment.trim() || "No Comment Write",
                userId: isUserData._id,
                blogId: blog_Id,
            });
            onCommentChange(); 
            setIsComment("");
            fetchComments();
        } catch (err) {
            console.log(err);
        }
    };

    const fetchComments = async () => {
        try {
            const res = await axios.get("http://localhost:3050/api/likeComment/get-comments", {
                params: { blogId: blog_Id },
            });
            setIsAllComment(res.data.comments);
            setIsLength(res.data.comments.length);
        } catch (err) {
            console.log(err);
        }
    };

    const handleInput = (e) => {
        const textarea = textareaRef.current;
        setIsComment(e.target.value);
        if (textarea) {
            textarea.style.height = "auto";
            textarea.style.height = `${textarea.scrollHeight}px`;
        }
    };

    useEffect(() => {
        if (isUserData?._id && blog_Id) {
            fetchComments();
        }
    }, [isUserData, blog_Id]);

    return (
        <div className={style.container}>
            <div className={style.comment_count}>
                <p className={style.length}>{isLength} Comments</p>
            </div>

            <div className={style.comment_div}>
                <div className={style.img_div}>
                    <img
                        src='/images/profile.png'
                        alt="Loading.."
                        className={style.img}
                    />
                </div>
                <textarea
                    className={style.textarea}
                    ref={textareaRef}
                    value={isComment}
                    onInput={handleInput}
                    placeholder="Write a comment..."
                />
            </div>

            <div className={style.button_div}>
                <button className={style.cancel} onClick={() => setIsComment("")}>Cancel</button>
                <button className={style.comment} onClick={fetchComment}>Comment</button>
            </div>

            <div className={style.comments_wrapper}>
                {
                    isAllComment.length > 0 && isAllComment.map(({ _id, text, user, createdAt }) => (
                        <div key={_id} className={style.comment_box}>
                            <img
                                src={user?.profile || '/images/profile.png'}
                                alt={user?.name || "user"}
                                className={style.user_img}
                            />
                            <div className={style.user_info}>
                                <div className={style.user_header}>
                                    <span className={style.user_name}>@{user?.name || "Anonymous"}</span>
                                    <span className={style.comment_date}>
                                        {moment(createdAt).fromNow()}
                                    </span>
                                </div>
                                <p className={style.comment_text}>{text}</p>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default Comment;
