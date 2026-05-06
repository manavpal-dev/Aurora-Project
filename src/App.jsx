import React from 'react'
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Featured from './sections/Featured';
import Story from './sections/Story';
import Testimonials from './sections/Testimonials';
import Newsletter from './sections/Newsletter';
import Footer from './sections/Footer';

const App = () => {
  return (
    <div >
      <Navbar />
      <Hero />
      <Featured />
      <Story />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  )
}

export default App