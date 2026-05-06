import React from 'react'
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Featured from './sections/Featured';
import Story from './sections/Story';

const App = () => {
  return (
    <div >
      <Navbar />
      <Hero />
      <Featured />
      <Story />
    </div>
  )
}

export default App