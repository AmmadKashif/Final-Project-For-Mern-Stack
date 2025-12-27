import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'


const About = ({setPlayState}) => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img} alt="" className='about-img' />
            <img src={play_icon} alt="" className='play-icon' onClick={()=>{ setPlayState(true) }
            } />
        </div>
        <div className="about-right">
            <h3>ABOUT US</h3>
            <h2>MUMBLING TOMMOROW'S GAMES</h2>
            <p>Game development is a creative process that combines coding, design, and storytelling to build interactive experiences. Developers use various tools and engines to bring their ideas to life. </p>
            <p>Game animation brings characters and worlds to life through movement and visual effects. Animators use software to create realistic or stylized actions that enhance gameplay.</p>
            <p>Selling games involves marketing, distribution, and reaching the right audience. Developers can use platforms like Steam, PlayStation Store, or mobile app stores to sell their creations. </p>
        </div>
      
    </div>
  )
}

export default About
