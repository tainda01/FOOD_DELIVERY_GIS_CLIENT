import React, { useContext, useEffect, useState } from 'react';
import './SearchForm.css';
import { assets } from '../../assets/frontend_assets/assets';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';

const SearchForm = ({ setShowSearchForm }) => {

    const { fetchFoodlist,setSearch } = useContext(StoreContext);
    const [searchText,setSearchText] = useState('')


    const onSearch = async (searchText) => {
        setSearch(searchText);
        setShowSearchForm(false);
    };

    return (
        <div className='search-form'>
            <div className="search-form-container">
                <div className="login-popup-title">
                    <h2>Search for products</h2>
                    <img onClick={() => setShowSearchForm(false)} src={assets.cross_icon} alt="Close" />
                </div>
                <div className="search-form-inputs">
                    <input name='searchText' value={searchText} onChange={(e) => setSearchText(e.target.value)}  type="text" placeholder='Your dish' required />
                </div>
                <a href="#food-display" onClick={()=>onSearch(searchText)}>Tìm kiếm</a>
            </div>
        </div>
    );
};

export default SearchForm;
