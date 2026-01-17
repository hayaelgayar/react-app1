import React from 'react'
import Navbar from '../Mynavbar/Mynavbar';
import Footer from '../Footer/Footer';
import { Outlet } from 'react-router-dom';


export default function Layout() {
  return <div>
  <Navbar/>
     <div>
      <Outlet/>
     </div>
  <Footer/>
  
  
  </div>
}
