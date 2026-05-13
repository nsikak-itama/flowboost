import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/mini-Dashboard.jpg'
import Navbar from '../Components/Navbar'
import Hero from '../Components/Sections/Hero'
import Features from '../Components/Sections/Features'
import reports from '../src/assets/reports.png'
import Team from '../src/assets/team.svg'
import Recommendations from '../src/assets/recommendations.svg'
import Security from '../src/assets/secure.png'
import Trusted from '../Components/Sections/Trusted'
import Logo from '../src/assets/logo.svg'
import Logo1 from '../src/assets/logo-1.svg'
import Logo2 from '../src/assets/logo-2.svg'
import Logo3 from '../src/assets/logo-3.svg'
import Logo4 from '../src/assets/logo-4.svg'
import Logo5 from '../src/assets/logo-5.svg'
import GetStarted from '../Components/Sections/GetStarted'
import stepImg1 from '../src/assets/material-symbols_person-add-rounded.png'
import stepImg2 from '../src/assets/clarity_connect-line.png'
import stepImg3 from '../src/assets/uil_arrow-growth.png'
import Why from '../Components/Sections/Why'
import User1 from '../src/assets/User Thumb.png'
import User2 from '../src/assets/User Thumb2.png'
import User3 from '../src/assets/User Thumb3.png'
import Reviews from '../Components/Sections/Reviews'
import Pricing from '../Components/Sections/Pricing'
import Call from '../Components/Sections/Call'
import Footer from '../Components/Footer'
import Youtube from '../src/assets/youtube.png'
import Instagram from '../src/assets/instagram.png'
import Facebook from '../src/assets/facebook.png'
import Twitter from '../src/assets/twitter.png'
import Linkedin from '../src/assets/linkedin.png'


function App() {
  return(
    <main>
      <Navbar/>
      <Hero heroImg={heroImg}/>
      <Features reports={reports} collaboration={Team} recommendations={Recommendations} secure={Security} />
      <Trusted company={Logo} company1={Logo1} company2={Logo2} company3={Logo3} company4={Logo4} company5={Logo5}/>
      <GetStarted step1={stepImg1} step2={stepImg2} step3={stepImg3}/>
      <Why/>
      <Reviews user1={User1} user2={User2} user3={User3}/>
      <Pricing/>
      <Call/>
      <Footer youtube={Youtube} facebook={Facebook} twitter={Twitter} instagram={Instagram} linkedin={Linkedin}/>
    </main>
  )
}

export default App
