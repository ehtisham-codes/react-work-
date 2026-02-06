

import { Route, Routes } from "react-router-dom";
import About from "./components/About/About";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/header/Navbar"
import Home from "./components/home/Home";
import Contact from "./components/Contact/Contact";
import Github from "./components/Github/Github";


export default function App() {
   const download = () => {
        alert("Download button clicked!");
    } 
  const name = "Ehtisham";
  return (
    <>
       <Navbar/>
    <Routes>
    
      <Route path="/" element={<Home  />} /> 
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/github" element={<Github/>}/>
    </Routes>
    <Footer/>

    </>

   
    
  );
}
