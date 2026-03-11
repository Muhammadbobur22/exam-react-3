import React from 'react'
import Header from './components/header/Header'

import { Route, Routes } from 'react-router-dom'
import Categories from './components/categories/Categories'
import Home from './home/Home'
import Footer from './components/footer/Footer'


const App = () => {
  return (
    <div>
      <Header/>
    
      <Routes>
         <Route path='/' element={<Home/>}/>
        <Route path='/categories' element={<Categories/>} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
