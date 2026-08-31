import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AddSuppliers from './Pages/AddSuppliers.jsx'
import AllSuppliers from './Pages/AllSuppliers.jsx'
import AllCustomer from './Pages/AllCustomer.jsx'
import AddCustomer from './Pages/AddCustomer.jsx'
import Login from './Pages/Login.jsx'
import Registrrion from "./Pages/Registrrion.jsx"



const App = () => {
  return (
      <BrowserRouter>
      <Routes>
        <Route path='/AddSuppliers' element={<AddSuppliers/>}/>
        <Route path='/AllSuppliers' element={<AllSuppliers/>}/>
        <Route path='/AllCustomer' element={<AllCustomer/>}/>
        <Route path='/AddCustomer' element={<AddCustomer/>}/>

      <Route path='/' element={<Login/>}/>
      <Route path='/Registrrion' element={<Registrrion/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
