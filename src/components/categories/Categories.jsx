import React from 'react';
import { Link } from 'react-router-dom';
import './Categories.css';
import { IoIosArrowBack } from "react-icons/io";
import { TfiLayoutGrid2, TfiList } from "react-icons/tfi";

// Rasmlarni import qilish
import mobileImg from '../../assets/mobile.png';
import cosmeticsImg from '../../assets/cosmetics.png';
import electronicsImg from '../../assets/electronics.png';
import furnitureImg from '../../assets/furniture.png';
import watchesImg from '../../assets/watches.png';
import decorImg from '../../assets/decor.png';

const Categories = () => {
  const categoryData = [
    { id: 1, name: "Mobile", img: mobileImg, path: "/category/mobile" },
    { id: 2, name: "Cosmetics", img: cosmeticsImg, path: "/category/cosmetics" },
    { id: 3, name: "Electronics", img: electronicsImg, path: "/category/electronics" },
    { id: 4, name: "Furniture", img: furnitureImg, path: "/category/furniture" },
    { id: 5, name: "Watches", img: watchesImg, path: "/category/watches" },
    { id: 6, name: "Decor", img: decorImg, path: "/category/decor" },
  ];

  const fullList = [...categoryData, ...categoryData, ...categoryData, ...categoryData ,...categoryData];

  return (
    <div className="categories-container">
      <div className="categories-header">
        <div className="header-left">
          <Link to="/">
            <button className="back-btn">
              <IoIosArrowBack size={20} />
            </button>
          </Link>
          <h2>All Categories</h2>
        </div>

        <div className="header-right">
          <div className="view-icons">
            <TfiLayoutGrid2 className="view-icon active" />
            <TfiList className="view-icon" />
            <span className="items-count">Showing 1 - 40 of 145 items</span>
          </div>
          
          <div className="filter-controls">
            <div className="show-count">
              To Show: <input type="number" defaultValue="9" />
            </div>
            <select className="sort-select">
              <option>Position</option>
              <option>Newest</option>
              <option>Price</option>
            </select>
          </div>
        </div>
      </div>

      <div className="categories-grid">
        {fullList.map((item, index) => (
          <Link key={index} to={item.path} className="category-card-link">
            <div className="category-card">
              <div className="image-wrapper">
                <img src={item.img} alt={item.name} />
              </div>
              <p className="category-name">{item.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;