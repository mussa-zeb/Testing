import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AddSuppliers from './Pages/AddSuppliers.jsx'
import AllSuppliers from './Pages/AllSuppliers.jsx'
import AllCustomer from './Pages/AllCustomer.jsx'
import AddCustomer from './Pages/AddCustomer.jsx'



const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/AddSuppliers' element={<AddSuppliers/>}/>
        <Route path='/AllSuppliers' element={<AllSuppliers/>}/>
        <Route path='/AllCustomer' element={<AllCustomer/>}/>
        <Route path='/AddCustomer' element={<AddCustomer/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App