import React from 'react'
import Carousel from '../components/carousel/Carousel'
import Banner from '../components/banner/Banner'
import Cards from '../components/cards/Cards'
import Brands from '../components/brands/Brands'

const Home = () => {
  return (
    <div>
      <Carousel />
      <Banner />
      <Cards />
      <Brands />
    </div>
  )
}

export default Home