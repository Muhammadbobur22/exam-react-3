import React from 'react';
import './Cards.css';

import redmiImg from '../../assets/redmi.png';
import pocoImg from '../../assets/poco.png';
import veloImg from '../../assets/velo.png';
import iqooImg from '../../assets/iqoo.png';

const dealsData = [
  { id: 1, img: redmiImg, name: "REDMI 13C 5G SMARTPHONE", price: "125", time: "5 Hours", color: "blue" },
  { id: 2, img: pocoImg, name: "POCO M6 PRO 5G SMARTPHONE", price: "125", time: "1 Hours", color: "red" },
  { id: 3, img: veloImg, name: "LIGIN ELECTRIC BICYCLE", price: "125", time: "5 Hours", color: "blue" },
  { id: 4, img: iqooImg, name: "IQOO Z6 LITE 5G SMARTPHONE", price: "125", time: "1 Hours", color: "red" },
];

const Cards = () => {
  return (
    <div className="deals-container">
      <div className="deals-header">
        <h2>TODAY'S DEALS OF THE DAY</h2>
        <div className="timer-main">
          Deals ends in <span>16d : 21h : 57m : 23s</span>
        </div>
        <button className="view-all-btn">VIEW ALL</button>
      </div>

      <div className="cards-grid">
        {dealsData.map((item) => (
          <div key={item.id} className="deal-card">
            <div className="image-wrapperr">
              <span className="badge-new">New</span>
              <img src={item.img} alt={item.name} className="product-img" />
            </div>
            
            <div className="card-info">
              <p className={`flash-deal ${item.color}`}>
                Flash Deal Ends in {item.time} !
              </p>
              <div className={`progress-bar ${item.color}`}>
                <div className="progress-fill"></div>
              </div>
              <h3 className="product-title">{item.name}</h3>
              <button className="buy-now-btn">
                BUY NOW - <span>₹{item.price}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cards;