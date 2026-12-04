import React from 'react'

import './Home.css'

import Header from '../components/header'
import Hero from '../components/Hero'
import Footer from '../components/footer'
import SobreMim from '../components/SobreMim'
import Skills from '../components/Skills'
import Projetos from '../components/Projetos'

const Home = () => {
  return (
    <div className="main-container">
      <Header />
      <Hero />
      <SobreMim />
      <Skills />
      <Projetos />
      <Footer />
    </div>
  )
}

export default Home