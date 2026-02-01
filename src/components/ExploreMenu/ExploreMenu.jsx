import React, { useRef } from 'react';
import './ExploreMenu.css';
import { menu_list } from '../../assets/frontend_assets/assets';

const ExploreMenu = ({ category, setCategory }) => {
    const menuRef = useRef(null);

    const handleDrag = (e) => {
        if (menuRef.current) {
            menuRef.current.scrollLeft += e.movementX * -1;
        }
    };

    return (
        <div className='explore-menu' id='explore-menu'>
            <h1>Explore our menu</h1>
            <p className='explore-menu-text'>
                Choose from a diverse selection of delicious dishes.
            </p>
            <div 
                ref={menuRef} 
                className="explore-menu-list"
                onMouseDown={(e) => e.target.setPointerCapture(e.pointerId)}
                onMouseMove={handleDrag}
            >
                {menu_list.map((item, index) => (
                    <div 
                        onClick={() => setCategory(prev => prev === item.menu_name ? "All" : item.menu_name)} 
                        key={index} 
                        className='explore-menu-list-item'
                    >
                        <img className={category === item.menu_name ? "active" : ""} src={item.menu_image} alt="" />
                        <p>{item.menu_name}</p>
                    </div>
                ))}
            </div>
            <hr />
        </div>
    );
}

export default ExploreMenu;
