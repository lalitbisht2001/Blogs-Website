"use client";
import React, { useEffect, useState } from 'react';
import style from "./userprofile.module.css";
import { useAuth } from '@/context/UserContext';
import axios from 'axios';

const UserProfile = () => {
    const [allUsers, setAllUsers] = useState([]);
    const [searchName, setSearchName] = useState("");
    const [followingMap, setFollowingMap] = useState({});
    const { isUserData } = useAuth();

    const fetchUsers = async () => {
        try {
            const res = await axios.get("http://localhost:3050/api/blog/getalluser");
            const users = res.data.users;
            setAllUsers(users);

            const followingIds = {};
            const loggedInUser = users.find(user => user._id === isUserData._id);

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
            fetchUsers();
        }
    }, [isUserData]);

    const handleFollowToggle = async (otherId) => {
        const isFollowing = followingMap[otherId];
        const endpoint = isFollowing ? 'unfollow' : 'follow';

        try {
            const res = await axios.post(`http://localhost:3050/api/blog/${endpoint}`, {
                userId: isUserData._id,
                otherId,
            });

            if (res.data.message) {
                setFollowingMap(prev => ({
                    ...prev,
                    [otherId]: !isFollowing
                }));
            }
        } catch (err) {
            console.log("Follow/unfollow error:", err);
        }
    };

    const handleSearch = (e) => {
        setSearchName(e.target.value);
    };

    const filteredUsers = allUsers.filter(user =>
        user._id !== isUserData?._id &&
        user.name.toLowerCase().includes(searchName.toLowerCase())
    );

    return (
        <div className={style.main}>
            <div className={style.input_div}>
                <input
                    type="text"
                    value={searchName}
                    onChange={handleSearch}
                    className={style.input}
                    placeholder="Search user by name"
                />
            </div>

            <div className={style.users_div}>
                {filteredUsers.length > 0 ? (
                    filteredUsers.map(user => (
                        <div key={user._id} className={style.box}>
                            <div className={style.image_div}>
                                <img
                                    src={user.profile}
                                    alt={user.name}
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
                    ))
                ) : (
                    <p>No users found.</p>
                )}
            </div>
        </div>
    );
};

export default UserProfile;
