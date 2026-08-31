import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";




import ProductCreate from "./pages/ProductCreate";


import Sidebar from "./Components/Sidebar";

function App() {
  return (
    <BrowserRouter>


      <Sidebar />


      <main className="ml-64 min-h-screen bg-slate-100">

        <Routes>

{/* 
          <Route
            path="/" element={<Admin />}
          /> */}
          <Route
          path="/productsCreate"
            element={<ProductCreate />}
          />

           
          



        </Routes>

      </main>

    </BrowserRouter>
  );
}

export default App;