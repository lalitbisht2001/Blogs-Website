'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/UserContext';
import { useRouter } from 'next/navigation';
import style from './editprofile.module.css';

const MAX_SIZE = 100 * 1024 * 1024;

const EditProfile = () => {
  const router = useRouter();
  const { isUserData } = useAuth();
  const [isProfile, setIsProfile] = useState(null);
  const [isCover, setIsCover] = useState(null);
  const [isDetail, setIsDetail] = useState({
    name: '',
    user_name: '',
    phone_number: '',
    email: '',
    gender: '',
    address: '',
    bio: '',
    profession: '',
    profile: '',
    profile_cover_image: '',
  });

  const [profileImage, setProfileImage] = useState(null);
  const [coverImage, setCoverImage] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:3050/api/blog/getuserbyId", {
          params: { _id: isUserData?._id },
        });
        setIsDetail(res.data.user);
      } catch (err) {
        console.error(err);
      }
    };

    if (isUserData?._id) {
      fetchUser();
    }
  }, [isUserData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setIsDetail((prev) => ({ ...prev, [name]: value }));
  };

  const handleProfileChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size > MAX_SIZE) {
      alert('Profile image must be less than 5MB.');
      return;
    }
    const imageURL = URL.createObjectURL(file);
    setIsProfile(imageURL);
    setProfileImage(file);
  };

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size > MAX_SIZE) {
      alert('Cover image must be less than 5MB.');
      return;
    }
    const imageURL = URL.createObjectURL(file);
    setIsCover(imageURL);
    setCoverImage(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', isDetail.name);
    formData.append('user_name', isDetail.user_name);
    formData.append('phone_number', isDetail.phone_number);
    formData.append('email', isDetail.email);
    formData.append('gender', isDetail.gender);
    formData.append('address', isDetail.address);
    formData.append('bio', isDetail.bio);
    formData.append('profession', isDetail.profession);
    if (profileImage) formData.append("profile", profileImage);
    if (coverImage) formData.append("profile_cover_image", coverImage);

    try {
      const res = await axios.post(
        'http://localhost:3050/api/blog/getEditById',
        formData,
        {
          params: { user_id: isUserData?._id },
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      if (res.status === 200) {
        alert('Profile updated successfully!');
        router.push('/profile');
      } else {
        console.error("Unexpected response:", res);
        alert('Something went wrong. Please try again.');
      }
    } catch (err) {
      const fallback = err.response?.data || err.message || "Something broke";
      console.error("Error from server:", fallback);

      if (typeof fallback === 'object') {
        alert(`Failed to update profile: ${JSON.stringify(fallback)}`);
      } else {
        alert(`Failed to update profile: ${fallback}`);
      }
    }
  };


  return (
    <div className={style.wrapper}>
      <h1 className={style.heading}>Edit Profile</h1>
      <form onSubmit={handleSubmit} className={style.container} encType="multipart/form-data">
        <div className={style.imageUploads}>
          <div className={style.image_div}>
            {
              isCover ? (
                <>
                  <img src={isCover} alt="Loading..." className={style.img} />
                </>
              ) : (
                <>
                  <input type="file" accept="image/*" className={style.img} onChange={handleCoverChange} /></>
              )
            }
            <p style={{ fontSize: "1.2em", fontWeight: "500" }}>Cover Image</p>
          </div>
          <div className={style.image_div}>
            {isProfile ? (
              <>
                <img src={isProfile} alt="Loading..." className={style.img} />
              </>
            ) : (
              <>
                <input
                  type="file"
                  accept="image/*"
                  className={style.img}
                  onChange={handleProfileChange}
                />
              </>
            )}
            <p style={{ fontSize: "1.2em", fontWeight: "500" }}>Upload Profile Image</p>
          </div>

        </div>

        <div className={style.box}>
          <div className={style.data_box}>
            <p className={style.name}>Name</p>
            <input name="name" value={isDetail.name || ''} onChange={handleChange} className={style.input} />
          </div>

          <div className={style.data_box}>
            <p className={style.name}>Username</p>
            <input name="user_name" value={isDetail.user_name || ''} onChange={handleChange} className={style.input} />
          </div>
        </div>

        <div className={style.box}>
          <div className={style.data_box}>
            <p className={style.name}>Phone Number</p>
            <input name="phone_number" value={isDetail.phone_number || ''} onChange={handleChange} className={style.input} />
          </div>

          <div className={style.data_box}>
            <p className={style.name}>Email</p>
            <input name="email" value={isDetail.email || ''} onChange={handleChange} className={style.input} />
          </div>
        </div>

        <div className={style.box}>
          <div className={style.data_box}>
            <p className={style.name}>Gender</p>
            <select className={style.select} name="gender" value={isDetail.gender || ''} onChange={handleChange}>
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className={style.data_box}>
            <p className={style.name}>Profession</p>
            <input name="profession" value={isDetail.profession || ''} onChange={handleChange} className={style.input} />
          </div>
        </div>
        <div>
          <p>Address</p>
          <input name="address" value={isDetail.address || ''} onChange={handleChange} className={style.input} />
        </div>
        <div>
          <p>Bio</p>
          <textarea name="bio" value={isDetail.bio || ''} onChange={handleChange} className={style.textarea} />
        </div>

        <button type="submit" className={style.submitBtn}>Save Changes</button>
      </form >
    </div >
  );
};

export default EditProfile;
