"use client";
import React, { useEffect, useState } from 'react';
import style from "./MainFollow.module.css";
import { useAuth } from '@/context/UserContext';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const MainFollow = () => {
    const [isUser, setIsUser] = useState([]);
    const [followingMap, setFollowingMap] = useState({});
    const { isUserData } = useAuth();
    const router = useRouter();

    const fetchUser = async () => {
        try {
            const res = await axios.get("http://localhost:3050/api/blog/getalluser");
            const users = res.data.users || [];
            setIsUser(users);

            const followingIds = {};
            const loggedInUser = users.find(user => user._id === isUserData?._id);

            if (loggedInUser?.following) {
                loggedInUser.following.forEach(id => {
                    followingIds[id] = true;
                });
            }

            setFollowingMap(followingIds);
        } catch (err) {
            console.log("Error fetching users:", err);
        }
    };

    useEffect(() => {
        if (isUserData?._id) {
            fetchUser();
        }
    }, [isUserData]);

    const handleFollowToggle = async (otherId) => {
        const isFollowing = followingMap[otherId];
        const endPoint = isFollowing ? 'unfollow' : 'follow';

        try {
            const res = await axios.post(`http://localhost:3050/api/blog/${endPoint}`, {
                userId: isUserData._id,
                otherId,
            });

            if (res.data.message) {
                setFollowingMap(prev => ({
                    ...prev,
                    [otherId]: !isFollowing,
                }));
            }
        } catch (err) {
            console.log("Follow/unfollow error:", err);
        }
    };

    return (
        <div className={style.main}>
            <div className={style.heading}>Some Blog Creators</div>
            <div className={style.users_div}>
                {
                    isUser && isUserData && isUser.map(user =>
                        user._id !== isUserData._id && (
                            <div key={user._id} className={style.box}>
                                <div className={style.image_div}>
                                    <img
                                        src={user.profile || "/images/profile.png"}
                                        alt={user.name || "User"}
                                        className={style.img}
                                    />
                                </div>
                                <p className={style.name}>{user.name}</p>
                                <button
                                    className={style.btn}
                                    onClick={() => handleFollowToggle(user._id)}
                                >
                                    {followingMap[user._id] ? "Following" : "Follow"}
                                </button>
                            </div>
                        )
                    )
                }
            </div>
            <div
                onClick={() => router.push("/userprofile")}
                className={style.heading}
                style={{ fontSize: "1.4em", cursor: "pointer" }}
            >
                Show More →
            </div>
        </div>
    );
};

export default MainFollow;
