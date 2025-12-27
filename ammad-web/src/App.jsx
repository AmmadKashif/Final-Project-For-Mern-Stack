import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Programs from './Components/Programs/Programs'
import Title from './Components/Title/Title'
import About from './Components/About/About'
import Campus from './Components/Campus/Campus'
import Testimonials from './Components/Testimonials/Testimonials'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import VideoPlayer from './Components/VideoPlayer/VideoPlayer'
import Auth from './Components/Auth/Auth'
import PremiumMembership from './Components/PremiumMembership/PremiumMembership'
import AdminDashboard from './Components/AdminDashboard/AdminDashboard'


const Home = ({ playState, setPlayState }) => (
  <div>
    <div className="container">
      <Title subTitle='OPPURTUNITIES'  title='OFFERS WE PROVIDE'/>
      <Programs/>
      <About setPlayState={setPlayState}/>
      <Title subTitle='GALLERY'  title='HUB PHOTOS'/>
      <Campus/>
      <Title subTitle='TESTIMONIALS'  title='What Users Say '/>
      <Testimonials/>
       <Title subTitle='CONTACT US'  title='JUST TELL US WERE YOUR GAME OVER'/>
      <Contact/>
      <Footer/>
      <VideoPlayer playState={playState} setPlayState={setPlayState}/>
    </div>
  </div>
)

const App = () => {
  const[playState, setPlayState] = React.useState(false);

  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={
          <>
            <Hero/>
            <Home playState={playState} setPlayState={setPlayState}/>
          </>
        } />
        <Route path="/auth" element={<Auth />} />
        <Route path="/premium" element={<PremiumMembership />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </div>
  )
}

export default App
