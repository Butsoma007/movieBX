import React from 'react'
import './Cat.css'

const Cat = ({ icon, label }) => {
    return (
        <div>
            <label>
                <span>{icon}</span>
                <h4 style={{color: 'inherit'}}>{label}</h4>
            </label>
        </div>
    )
}

export default Cat
