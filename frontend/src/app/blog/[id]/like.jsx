"use client";

import { useAuth } from '@/context/UserContext';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

const Like = ({ blog_Id }) => {
    const [isLiked, setIsLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(0);
    const { isUserData } = useAuth();

    const fetchLikeStatus = async () => {
        try {
            const res = await axios.get('http://localhost:3050/api/likeComment/check-like', {
                params: {
                    blogId: blog_Id,
                    userId: isUserData._id,
                },
            });

            setIsLiked(res.data.liked);
            setLikeCount(res.data.likeCount);
        } catch (err) {
            console.error("Error fetching like status", err);
        }
    };

    const handleToggleLike = async () => {
        try {
            const res = await axios.post('http://localhost:3050/api/likeComment/like', {
                userId: isUserData._id,
            }, {
                params: { blogId: blog_Id },
            });

            setIsLiked(res.data.liked);
            setLikeCount(res.data.likeCount);
        } catch (err) {
            console.error("Error toggling like", err);
        }
    };

    useEffect(() => {
        if (isUserData && blog_Id) {
            fetchLikeStatus();
        }
    }, [isUserData, blog_Id]);

    return (
        <div onClick={handleToggleLike} className="cursor-pointer flex items-center gap-2">
            {isLiked ? (
                <FaHeart className="text-red-500 text-3xl" />
            ) : (
                <FaRegHeart className="text-gray-500 text-3xl" />
            )}
            <span className="text-1xl">{likeCount}</span>
        </div>
    );
};

export default Like;
