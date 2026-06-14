import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Footer from './components/Footer';
import Nike from './more/Nike';
import Nike2 from './more/Nike2';
import Velocity from './more/Velocity';
import Porsche from './more/Porsche';
import Parfume from './more/Parfume';
import Mountain from './more/Mountain';
import Gotrip from './more/Gotrip';
import Grayson from './more/Grayson';
import Airpods from './more/Airpods';
import Clothes from './more/Clothes';
function App() {
  return (
    <>
      <Navbar/>
    <Routes>
      <Route path="/Nike" element={<Nike/>}/>
      <Route path="/Nike2" element={<Nike2/>}/>
      <Route path="/Velocity" element={<Velocity/>}/>
      <Route path="/Porsche" element={<Porsche/>}/>
      <Route path="/Parfume" element={<Parfume/>}/>
      <Route path="/Mountain" element={<Mountain/>}/>
      <Route path="/GoTrip" element={<Gotrip/>}/>
      <Route path="/Grayson" element={<Grayson/>}/>
      <Route path="/AirPods" element={<Airpods/>}/>
      <Route path="/Clothes" element={<Clothes/>}/>
      <Route path="/" element={<Home/>}/>
      <Route path="/Projects" element={<Projects/>}/>
      <Route path="/Skills" element={<Skills/>}/>
      
    </Routes>
    <Footer/>
    </>
  )
}

export default App