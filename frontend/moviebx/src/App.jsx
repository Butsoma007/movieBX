import React from 'react'
import './App.css'
import Navbar from './components/Header/Navbar'
import Nav from './components/Nav/Nav'
import Home from './Pages/Home/Home'
import Movie from './Pages/Movie/Movie'
import Series from './Pages/Series/Series'
import Anime from './Pages/Anime/Anime'
import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div className='app'>
      <Navbar />
      <div className="cont">
        <Nav />
        <div className="container">
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/movie' element={<Movie/>}/>
            <Route path='/series' element={<Series/>}/>
            <Route path='/anime' element={<Anime/>}/>
          </Routes>
        </div>
      </div>
      <Footer/>
    </div>
  )
}

export default App
