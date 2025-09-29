import { Hello } from "./components/Hello"
import { Card } from "./components/Card"
import { useState } from "react"
import { TextField } from "./components/TextField"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { HomePages } from "./pages/Home"


const App = () => {
 return (
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<HomePages/>} />
     <Route path="/feautures" element={<feauturesPages/>} />
      <Route path="/contact" element={<contactPages/>} />
   </Routes>
  </BrowserRouter>
  );
}

export default App