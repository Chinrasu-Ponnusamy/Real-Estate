import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from"./pages/Layout";
import Home from"./pages/Home";
import About from"./pages/About";
import Pages from"./pages/Pages";
import Property from"./pages/Property";
import Contact from"./pages/Contact";
import  Property1 from"./pages/Property-list";
import  Property2 from"./pages/Property-type";
import  Property3 from"./pages/Property-agent";
import Testimonial from"./pages/Testimonial";
import Error from "./pages/Error";


export default function App()
{
  return(
    <BrowserRouter>
    <Routes>
      <Route element={<Layout/>}>
      <Route index element={<Home/>}/>
      <Route path="about" element={<About/>}/>
      <Route path="pages" element={<Pages/>}/>
      <Route path="property" element={<Property/>}/>
      <Route path="contact" element={<Contact/>}/>
      <Route path="property-list" element={<Property1 />} />
          <Route path="property-type" element={<Property2 />} />
          <Route path="property-agent" element={<Property3 />} />
          <Route path="testimonial" element={<Testimonial/>} />
         {/* 404 Route */}
          <Route path="*" element={<Error />} />
      </Route>
    </Routes>
    </BrowserRouter>
  )
}
const root= ReactDOM.createRoot(document.getElementById("root"))
root.render(<App/>)
