import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './Pages/Login.jsx'
import Registrrion from "./Pages/Registrrion.jsx"



const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login/>}/>
      <Route path='/Registrrion' element={<Registrrion/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
