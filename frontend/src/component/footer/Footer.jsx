import React from 'react'
import style from "./Footer.module.css";


const Footer = () => {
    return (
        <div className={style.main}>
            <div className={style.container}>
                <div className={style.box}>
                    <h1 className={style.heading}>
                        Help
                    </h1>
                    <div className={style.box_div}>
                        <p>Help Center</p>
                        <p>Help Forum</p>
                        <p>Video Tutorials</p>
                    </div>
                </div>
                <div className={style.box}>
                    <h1 className={style.heading}>
                        Community
                    </h1>
                    <div className={style.box_div}>
                        <p>Blogger Buzz</p>
                        <p>Privacy</p>
                        <p>Content Policy</p>
                    </div>
                </div>
                <div className={style.box}>
                    <h1 className={style.heading}>Developers</h1>
                    <div className={style.box_div}>
                        <p>Terms of Service</p>
                        <p>Blogger API</p>
                        <p>Developer Forum</p>
                    </div>
                </div>
            </div>
            <div className={style.bottom}>
                copyright@ developed by Lalit Bisht
            </div>
        </div>
    )
}

export default Footer
