"use client";

import { useEffect, useState } from "react";
import style from "./Main1.module.css";
import axios from "axios";
import { useAuth } from "@/context/UserContext";
import { useRouter } from "next/navigation";

const Main1 = () => {
    const [isBlog, setIsBlog] = useState([]);
    const [isAuthor, setIsAuthor] = useState({});
    const { isUserData } = useAuth();
    const router = useRouter();

    const fetchBlog = async () => {
        try {
            const res = await axios.get('http://localhost:3050/api/post/getAllBlogs', {
                params: { userId: isUserData?._id || "" }
            });

            const sortedBlogs = res.data.blog.sort(
                (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
            );
            setIsBlog(sortedBlogs);

            const authorsDetails = {};
            for (const blog of res.data.blog) {
                if (!authorsDetails[blog.author]) {
                    const authorRes = await axios.get('http://localhost:3050/api/blog/getuserbyId', {
                        params: { _id: blog.author }
                    });
                    authorsDetails[blog.author] = authorRes.data.user;
                }
            }

            setIsAuthor(authorsDetails);
        } catch (err) {
            console.log("Error fetching blogs:", err);
        }
    };

    useEffect(() => {
        if (isUserData?._id) {
            fetchBlog();
        }
    }, [isUserData]);

    return (
        <div className={style.main}>
            <div className={style.container}>
                <div className={style.upper_div}>Read Our Blog</div>
            </div>
            <div className={style.heading}>
                <p className={style.main_heading}>Weekly Articles with insight into the weekend's message</p>
                <p>Our blog takes the message from the weekend and lays out next right steps, so you can hear a message and do a message in practical ways.</p>
            </div>

            <div className={style.box_container}>
                {isBlog.slice(0, 8).map((blog) => (
                    <div key={blog._id} className={style.box}>
                        <img
                            src={blog.cover_image || "/images/default-blog.png"}
                            alt={blog.title}
                            className={style.img}
                        />
                        <div className={style.info}>
                            <p className={style.title}>{blog.title}</p>
                            <p className={style.date}>{new Date(blog.createdAt).toDateString()}</p>
                            <p
                                onClick={() => router.push(`/blog/${blog._id}`)}
                                style={{ cursor: "pointer", color: "blue" }}
                            >
                                Read More →
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {isBlog.length > 8 && (
                <div
                    className={style.showMore}
                    onClick={() => router.push("/blog")}
                    style={{
                        textAlign: "center",
                        fontSize: "1.2rem",
                        marginTop: "2rem",
                        cursor: "pointer",
                        color: "blue"
                    }}
                >
                    Show More →
                </div>
            )}
        </div>
    );
};

export default Main1;
