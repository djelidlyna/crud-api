 import React from 'react'
 import Products from './Components/Products'
 import SingleProduct from './Components/SingleProduct'
 import Addproduct from './Components/Addproduct'
 import {createContext}from 'react'
 function App() {
   return (
     <div>
      <Addproduct></Addproduct>

      <Mycontext.Provider value={createContext}>
      <Products></Products>
      </Mycontext.Provider>

      <SingleProduct></SingleProduct>

     </div>
   )
 }
 
 export default App
 export const Mycontext=createContext();