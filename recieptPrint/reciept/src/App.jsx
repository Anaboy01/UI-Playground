import React from 'react'
import Header from './components/Header'
import NavBar from './components/NavBar'
import Print from './components/Print'
import Pay from './components/Pay'
import Footer from './components/Footer'



const App = () => {
  return (
    <div className='bg-gray-200 shadow-sm flex flex-col justify-center align-center h-screen'>
     <div className='max-w-md w-full mx-auto flex flex-col gap-6 bg-gray-100 p-[15px] h-auto '>
      <Header />
      <NavBar/>
      <Print/>
      <Pay/>
      <Footer/>
     </div>
    </div>
  )
}

export default App