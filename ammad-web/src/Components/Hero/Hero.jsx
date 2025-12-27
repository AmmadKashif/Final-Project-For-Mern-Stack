import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
      <div className='hero-text'>
        <h1>SO GUYS SPLASH IT UP</h1>
        <p>Well known platform for tracing your idea into gaming community <br />And make are life successfull</p>
        <button className='btn'>Get Started <img src={dark_arrow} alt="" /> </button>
      </div>
    </div>
  )
}

export default Hero
