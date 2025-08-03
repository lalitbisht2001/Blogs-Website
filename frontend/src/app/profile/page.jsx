"use client"

import React, { useEffect, useState } from 'react'
import style from "./profile.module.css";
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/UserContext';
import axios from 'axios';
import Image from 'next/image';

const Profile = () => {
    const router = useRouter();
    const { isUserData } = useAuth();
    const [isDetail, setIsDetail] = useState(null);

    const fetchUser = async () => {
        try {
            const res = await axios.get("http://localhost:3050/api/blog/getuserbyId", {
                params: { _id: isUserData._id }
            })
            setIsDetail(res.data.user);
            // console.log(res.data.user)
        }
        catch (err) {
            console.log(err);
        }
    }
    useEffect(() => {
        if (isUserData?._id) {
            fetchUser();
        }
    }, [isUserData]);

    return (
        <div className={style.main}>
            <div className={style.container}>
                {
                    isDetail && (
                        <>
                            <div className={style.image_div}>
                                <Image
                                    src={isDetail.profile_cover_image || "/images/background.jpeg"}
                                    alt='Loading..'
                                    width={5000}
                                    height={5000}
                                    className={style.cover_image}
                                    priority
                                />
                                <img
                                    src={isDetail.profile || "/images/profile.png"}
                                    alt='Loading..'
                                    width={5000}
                                    height={5000}
                                    className={style.profile_image}
                                />
                            </div>

                            <div className={style.box_container}>
                                <div className={style.about_div}>
                                    <div className={style.box}>
                                        <p className={style.name}>Name</p>
                                        <p className={style.value}>{isDetail.name}</p>
                                    </div>
                                    <div className={style.box}>
                                        <p className={style.name}>Email</p>
                                        <p className={style.value}>{isDetail.email}</p>
                                    </div>
                                    <div className={style.box}>
                                        <p className={style.name}>Gender</p>
                                        <p className={style.value}>{isDetail.gender}</p>
                                    </div>
                                    <div className={style.box}>
                                        <p className={style.name}>Address</p>
                                        <p className={style.value}>{isDetail.address}</p>
                                    </div>
                                    <div className={style.box}>
                                        <p className={style.name}>Profession</p>
                                        <p className={style.value}>{isDetail.profession}</p>
                                    </div>
                                    <div className={style.bio_div}>
                                        <p>{isDetail.bio || "Bio of User"}</p>
                                    </div>
                                </div>
                                <div className={style.btn_div}>
                                    <div className={style.details}>
                                        <div className={style.details_box}>
                                            <p className={style.number}>{isDetail.follower.length}</p>
                                            <p className={style.detail_name}>Followers</p>
                                        </div>
                                        <div className={style.details_box}>
                                            <p className={style.number}>{isDetail.following.length}</p>
                                            <p className={style.detail_name}>Following</p>
                                        </div>
                                        <div className={style.details_box}>
                                            <p className={style.number}>{isDetail.blog_post.length}</p>
                                            <p className={style.detail_name}>Blog</p>
                                        </div>
                                    </div>
                                    <div className={style.edit_btn}>
                                        <button className={style.btn} onClick={() => router.push("/profile/editprofile")}>Edit Profile</button>
                                    </div>
                                </div>
                            </div>
                        </>
                    )
                }
            </div>
        </div>
    )
}

export default Profile
