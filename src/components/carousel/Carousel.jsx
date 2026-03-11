




import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

import { Navigation } from "swiper/modules";
import "./Carousel.css";

export default function Carousel() {
  return (
    <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
      
      <SwiperSlide>
        <div className="slide">
          <div className="slide-text">
            <p>Best Deal Online on smart watches</p>
            <h1>LATEST NIKE SHOES</h1>
            <span>UP to 80% OFF</span>
          </div>

          <div className="slide-img">
            <img src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600" />
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="slide">
          <div className="slide-text">
            <p>Best Quality Running Shoes</p>
            <h1>SPORT COLLECTION</h1>
            <span>UP to 60% OFF</span>
          </div>

          <div className="slide-img">
            <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" />
          </div>
        </div>
      </SwiperSlide>

    </Swiper>
  );
}
