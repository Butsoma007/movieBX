import React from 'react'
import Slider from '../../components/Slider/Slider'

const Movie = () => {
  const slides = [
      {url: "http://localhost:5173/emoji.jfif", title: "emoji"},
      {url: "http://localhost:5173/hop.jfif", title: "hop"},
      {url: "http://localhost:5173/men in black 2.jfif", title: "men in black 2"},
      {url: "http://localhost:5173/epic.jfif", title: "epic"},
      {url: "http://localhost:5173/immortals.jfif", title: "immortals"},
    ]
  
    const containerStyle = {
      width: "900px",
      height: "480px",
      margin: "0 auto",
    }
  
    return (
      <div style={containerStyle}>
        <Slider slides={slides} parentWidth={900} />
      </div>
    )
}

export default Movie
