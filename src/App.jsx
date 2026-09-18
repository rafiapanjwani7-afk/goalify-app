import React from 'react'
import Navbar from './components/Navbar'
import Goalify from './pages/Goalify'
import bgImage from './assets/background.png'


const App = () => {
  return (
    <>
    <div className="min-h-screen w-full bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${bgImage})` }}>
      {/* <Navbar/> */}
     <Goalify/> 
     </div>
    </>
  )
}

export default App
