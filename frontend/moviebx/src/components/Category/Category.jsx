import React from 'react'
import './Category.css'

const Category = (props) => {
  return (
    <div className='cat'>
      <h3>{props.text}</h3>
    </div>
  )
}

export default Category
