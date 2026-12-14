import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router'
import Home from './pages/Home'
import Contact from './pages/Contact'

// remove unwanted imports => alt + shift + o  

function App() {


  return (
    <>
       {/* for import=> ctrl + spacebar  */}
    <Routes>
      <Route path='/' element={<Home/>}  />
      <Route path='/contact' element={<Contact/>}  />
    </Routes>



    </>
  )
}

export default App
