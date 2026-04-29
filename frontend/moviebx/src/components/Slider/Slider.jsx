import React, { useEffect, useRef, useState } from 'react'
import { FaChevronLeft, FaChevronRight, FaCircle } from 'react-icons/fa'


const slideStyles = {
  width: "100%",
  height: "100%",
  borderRadius: "10px",
  backgroundSize: "cover",
  backgroundPosition: "center",
}

const sliderStyle = {
  position: 'relative',
  height: '100%',
  // width: 'auto'
}

const slidesContainerOverflowStyles = {
  height: '100%',
  overflow: 'hidden', 
}

const leftArrowStyle = {
  position: 'absolute',
  top: '50%',
  left: '32px',
  transform: 'translate(0, -50%)',
  fontSize: '45px',
  color: '#ff0',
  cursor: 'pointer',
  zIndex: '2',
}

const rightArrowStyle = {
  position: 'absolute',
  top: '50%',
  right: '32px',
  transform: 'translate(0, -50%)',
  fontSize: '45px',
  color: '#ff0',
  cursor: 'pointer',
  zIndex: '2',
}

const slideContainerStyles = {
  display: 'flex',
  height: '100%',
  transition: 'transform ease-out 0.3s',
}

const dotStyles = {
  margin: '0.3px',
  cursor: 'pointer',
  fontSize: '20px'
}

const dotContainerStyles = {
  display: 'flex',
  columnGap: '20px',
  justifyContent: 'center',
  position: 'absolute',
  bottom: '12px',
  width: '100%',
  zIndex: 1,
  transition: 'color 0.3s ease',
}

const Slider = ({ slides, parentWidth }) => {

  const timerRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0
    const newSlide = isFirstSlide ? slides.length - 1 : currentIndex - 1
    setCurrentIndex(newSlide)
  }

  const goToNext = () => {
    const isLastSlide = currentIndex === slides.length - 1
    const newSlide = isLastSlide ? 0 : currentIndex + 1
    setCurrentIndex(newSlide)
  }

  const goToSlide = slideIndex => {
    setCurrentIndex(slideIndex);
  }

  const getSlideStylesWithBackground = slideIndex => ({
    ...slideStyles,
    backgroundImage: `url(${slides[slideIndex].url})`,
    width: `${parentWidth}px`,
  })

  const getSlidesContainerStylesWithWidth = () => ({
    ...slideContainerStyles,
    width: `${parentWidth * slides.length}px`,
    transform: `translateX(${-(currentIndex * parentWidth)}px)`,
  })

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }
    timerRef.current = setTimeout(() => {
      goToNext()
    }, 5000)
    return () => clearTimeout(timerRef.current)
  },[goToNext])




  return (
    <div style={sliderStyle}>
      <FaChevronLeft style={leftArrowStyle} onClick={goToPrevious} />
      <FaChevronRight style={rightArrowStyle} onClick={goToNext} />
      <div style={slidesContainerOverflowStyles}>
        <div style={getSlidesContainerStylesWithWidth()}>
          {slides.map((slide, slideIndex) => (
            <div key={slideIndex} style={getSlideStylesWithBackground(slideIndex)}></div>
          ))}
        </div>
      </div>
      <div style={dotContainerStyles}>
        {slides.map((dots, slideIndex)=> (
          <div key={slideIndex} style={{...dotStyles, color: slideIndex === currentIndex ? '#fff' : 'rgba(0,0,0,0.7)'}} onClick={() => goToSlide(slideIndex)}><FaCircle size={15}/></div>
        ))}
      </div>
    </div>
  )
}

export default Slider
