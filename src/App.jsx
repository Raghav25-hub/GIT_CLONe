import React from 'react'
import Navbar from './Navbar'
import Slidebar from './Slidebar'

const App = () => {
  return (
    <div className='bg-black w-full h-screen text-white px-2'>
      <div>
        <Navbar/>
        <Slidebar/>
      </div>
    </div>
  )
}

export default App
