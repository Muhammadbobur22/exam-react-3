import React from "react";
import "./Brands.css";

import zara from "../../assets/zara.png";
import dg from "../../assets/dg.png";
import hm from "../../assets/hm.png";
import chanel from "../../assets/chanel.png";
import prada from "../../assets/prada.png";
import biba from "../../assets/biba.png";

const Brands = () => {

  const brands = [
    { id: 1, img: zara },
    { id: 2, img: dg },
    { id: 3, img: hm },
    { id: 4, img: chanel },
    { id: 5, img: prada },
    { id: 6, img: biba },
  ];

  return (
    <div className="brands">

      <h2 className="brands_title">SHOP BY BRANDS</h2>

      <div className="brands_container">
        {brands.map((brand) => (
          <div className="brand_card" key={brand.id}>
            <img src={brand.img} alt="brand" />
          </div>
        ))}
      </div>

    </div>
  );
};

export default Brands;