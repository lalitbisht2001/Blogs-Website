"use client"

import React, { useState } from 'react'
import style from "./signup.module.css";
import Link from 'next/link';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const Signup = () => {
    const router = useRouter();
    const [isInput, setIsInput] = useState({
        name: "",
        email: "",
        password: "",
    });

    const handleData = (e) => {
        const { name, value } = e.target;
        setIsInput((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:3050/api/blog/signup', isInput, {
                headers: {
                    "Content-Type": "application/json"
                }
            });
            console.log("User created:", res.data);
            setInterval(() => {
                handleMessage();
            }, 4000)
            setIsInput({
                name: "",
                email: "",
                password: "",
            });
            router.push("/authentication/signin");
        } catch (err) {
            console.log("This is some error", err.response?.data || err.message);
        }
    }
    const handleMessage = () => {
        return (
            <div className={style.message_div} >
                <p className={style.message}>The SignUp is Successfully executed.</p>
            </div >
        )
    }
    return (
        <div className={style.main}>
            <div className={style.container}>
                <h1 className={style.heading}>Sign up</h1>
                <form onSubmit={handleSubmit} method='POST' className={style.form}>
                    <div>
                        <p className={style.name}>Name</p>
                        <input
                            type='text'
                            name='name'
                            value={isInput.name}
                            onChange={handleData}
                            placeholder='Full Name'
                            className={style.input}
                        />
                    </div>
                    <div>
                        <p className={style.name}>Email</p>
                        <input
                            type='email'
                            name='email'
                            value={isInput.email}
                            onChange={handleData}
                            placeholder='Email'
                            className={style.input}
                        />
                    </div>
                    <div>
                        <p className={style.name}>Password</p>
                        <input
                            type='password'
                            placeholder='Password'
                            name='password'
                            value={isInput.password}
                            onChange={handleData}
                            className={style.input}
                        />
                    </div>
                    <div>
                        <p>I agree to Blog's
                            <b>Terms of service , Privacy Policy</b>
                            and <b>Content Policies</b>
                        </p>
                    </div>
                    <div className={style.btn_div}>
                        <button type='submit' className={style.btn}>
                            Create account
                        </button>
                    </div>
                    <div></div>
                    <div>
                        Already have an Account ? <Link href="/authentication/signin" className={style.link}>LoginIn</Link>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Signup
