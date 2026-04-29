import React, { useState } from 'react'
import Slider from '../../components/Slider/Slider'
import { movie_list } from '../../assets/assets'
import { FaStar } from 'react-icons/fa6'
import './Home.css'






const containerStyle = {
  width: "900px",
  height: "480px",
  margin: "0 auto",
}

const popularStyles = {
  width: '100%',
  padding: '10px',
  marginTop: '10px',
}

const popularCardStyles = {
  backgroundColor: 'rgba(255,255,255,0.2)',
  backdropFilter: 'blur(30px)',
  padding: '8px',
  borderRadius: '20px'
}

const popularListStyles = {
  display: 'flex',
  alignItems: 'center',
  // flexWrap: 'wrap',
  // gap: '20px',
  overflowX: 'scroll',
  marginBottom : '20px',
  width: '100%',
  gap: '15px',
  // justifyContent: 'center',
}

const cardStyles = {
  width: '150px',
  height: '200px',
  backgroundPosition: 'center',
  backgroundSize: 'cover',
  borderRadius: '10px',
}

const textStyles = {
  width: '105px',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  textAlign: 'left',
  marginBottom: '8px'
}

const filterStyles = {
  display: 'flex',
  alignItems: 'center',
  gap: '20px',
  marginBottom: '20px',
}


const selectStyles = {
  backgroundColor: '#101010',
  color: 'whitesmoke',
  border: '1px solid #ff0',
  borderRadius: '8px',
  padding: '8px 12px',
  cursor: 'pointer',
  outline: 'none',
  fontSize: '14px',
  width: '100%',
}

const optionStyle = {
  padding: '8px 12px',
  cursor: 'pointer',
  color: 'whitesmoke',
  fontSize: '14px',
  width: 'auto',
  transition: '.3s ease-in-out',
}

const dropdownListStyles = {
  position: 'absolute',
  top: '100%',
  left: 0,
  backgroundColor: '#101010',
  border: '1px solid #ff0',
  borderRadius: '8px',
  zIndex: 100,
  width: '100%',
  maxHeight: '200px',
  overflowY: 'auto',
}

const rateContainerStyles = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  color: 'whitesmoke',
}

const rateStyles = {
  display: 'flex',
  gap: '10px',
  color: 'whitesmoke',
}

const Home = () => {

  const [yearOrder, setYearOrder] = useState('All')
  const [alphaOrder, setAlphaOrder] = useState('default')

  const sortedMovies = [...movie_list]
    .filter(movie => yearOrder === 'All' ? true : String(movie.year) === String(yearOrder))
    .filter(movie => alphaOrder === 'default' ? true : movie.name.charAt(0).toUpperCase() === alphaOrder)

  const years = [...new Set(movie_list.map(movie => movie.year))].sort((a, b) => a - b)
  const letters = [...new Set(movie_list.map(movie => movie.name.charAt(0).toUpperCase()))].sort()

  const slides = [
    { url: "http://localhost:5173/hop.jfif", title: "hop" },
    { url: "http://localhost:5173/men%20in%20black%202.jfif", title: "men in black 2" },
    { url: "http://localhost:5173/emoji.jfif", title: "emoji" },
    { url: "http://localhost:5173/immortals.jfif", title: "immortals" },
    { url: "http://localhost:5173/epic.jfif", title: "epic" },
  ]


  const [open, setOpen] = useState(null)

  return (
    <div style={{height: '100vh', overflow: 'scroll', }}>
      <div style={containerStyle}>
        <Slider slides={slides} parentWidth={900} />
      </div>

      {/* Popular Post  */}
      <div style={popularStyles}>
        <div style={filterStyles}>
          <h2 style={{ color: 'whitesmoke', fontSize: '30px' }}>What's Popular</h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ position: 'relative' }}>
              {/* trigger */}
              <div onClick={() => setOpen(open === 'year' ? null : 'year')} style={selectStyles}>
                {yearOrder === 'All' ? 'All Years' : yearOrder}
              </div>

              {/* options list */}
              {open === 'year' && (
                <div style={dropdownListStyles}>
                  <div onClick={() => { setYearOrder('All'); setOpen(null) }} style={optionStyle}>
                    All Years
                  </div>
                  {years.map((year, index) => (
                    <div key={index} onClick={() => { setYearOrder(year); setOpen(null) }} style={optionStyle}>
                      {year}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div style={{ position: 'relative' }}>
              {/* trigger */}
              <div onClick={() => setOpen(open === 'alpha' ? null : 'alpha')} style={selectStyles}>
                {alphaOrder === 'default' ? 'A-Z' : alphaOrder}
              </div>

              {/* options list */}
              {open === 'alpha' && (
                <div style={dropdownListStyles}>
                  <div onClick={() => { setAlphaOrder('default'); setOpen(null) }} style={optionStyle}>
                    A-Z
                  </div>
                  {letters.map((letter, index) => (
                    <div key={index} onClick={() => { setAlphaOrder(letter); setOpen(null) }} style={optionStyle}>
                      {letter}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div style={popularListStyles}>
          {sortedMovies.map((movie, cardIndex) => (
            <div key={cardIndex} style={popularCardStyles}>
              <img src={movie.image} style={cardStyles} alt="something here" />
              <h4 style={textStyles}>{movie.name}</h4>
              <div style={rateContainerStyles}>
                <div style={rateStyles}>
                  <FaStar style={{ color: 'yellow' }} />
                  <p>{movie.rate}</p>
                </div>
                <p>{movie.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Post  */}
      <div style={popularStyles}>
        <div style={filterStyles}>
          <h2 style={{ color: 'whitesmoke', fontSize: '30px' }}>What's Trending</h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            <div style={{ position: 'relative' }}>
              {/* trigger */}
              <div onClick={() => setOpen(open === 'year' ? null : 'year')} style={selectStyles}>
                {yearOrder === 'All' ? 'All Years' : yearOrder}
              </div>

              {/* options list */}
              {open === 'year' && (
                <div style={dropdownListStyles}>
                  <div onClick={() => { setYearOrder('All'); setOpen(null) }} style={optionStyle}>
                    All Years
                  </div>
                  {years.map((year, index) => (
                    <div key={index} onClick={() => { setYearOrder(year); setOpen(null) }} style={optionStyle}>
                      {year}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div style={{ position: 'relative' }}>
              {/* trigger */}
              <div onClick={() => setOpen(open === 'alpha' ? null : 'alpha')} style={selectStyles}>
                {alphaOrder === 'default' ? 'A-Z' : alphaOrder}
              </div>

              {/* options list */}
              {open === 'alpha' && (
                <div style={dropdownListStyles}>
                  <div onClick={() => { setAlphaOrder('default'); setOpen(null) }} style={optionStyle}>
                    A-Z
                  </div>
                  {letters.map((letter, index) => (
                    <div key={index} onClick={() => { setAlphaOrder(letter); setOpen(null) }} style={optionStyle}>
                      {letter}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div style={popularListStyles}>
          {sortedMovies.map((movie, cardIndex) => (
            <div key={cardIndex} style={popularCardStyles}>
              <img src={movie.image} style={cardStyles} alt="something here" />
              <h4 style={textStyles}>{movie.name}</h4>
              <div style={rateContainerStyles}>
                <div style={rateStyles}>
                  <FaStar style={{ color: 'yellow' }} />
                  <p>{movie.rate}</p>
                </div>
                <p>{movie.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home
