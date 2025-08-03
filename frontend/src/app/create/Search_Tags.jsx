"use client"

import React, { useState } from 'react';
import axios from 'axios';
import style from "./create.module.css";

const Search_Tags = ({ isInput, setIsInput }) => {
    const [tagQuery, setTagQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);

    const handleTagSearch = async (e) => {
        const query = e.target.value;
        setTagQuery(query);

        if (query.trim() === '') {
            setSearchResults([]);
            return;
        }

        try {
            const res = await axios.get(`http://localhost:3050/api/post/searchUser?query=${query}`);
            setSearchResults(res.data.users || []);
        } catch (err) {
            console.error('Search failed', err);
        }
    };

    const handleTagAdd = (user) => {
        if (!isInput.tags.some((tag) => tag._id === user._id)) {
            setIsInput((prev) => ({
                ...prev,
                tags: [...prev.tags, user],
            }));
        }
        setTagQuery('');
        setSearchResults([]);
    };

    const handleTagRemove = (id) => {
        setIsInput((prev) => ({
            ...prev,
            tags: prev.tags.filter((tag) => tag._id !== id),
        }));
    };

    return (
        <div className={style.tagWrapper}>
            <input
                type="text"
                placeholder="Tag people..."
                value={tagQuery}
                onChange={handleTagSearch}
                className={style.tag_input}
            />
            {searchResults.length > 0 && (
                <ul className={style.suggestions}>
                    {searchResults.map((user) => (
                        <li
                            key={user._id}
                            onClick={() => handleTagAdd(user)}
                            className={style.suggestionItem}
                        >
                            {user.name}
                        </li>
                    ))}
                </ul>
            )}
            <div className={style.tags}>
                {isInput.tags.map((tag) => (
                    <span key={tag._id} className={style.tag}>
                        {tag.name}
                        <button type="button" onClick={() => handleTagRemove(tag._id)}>
                            ×
                        </button>
                    </span>
                ))}
            </div>
        </div>
    );
};

export default Search_Tags;
