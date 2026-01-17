import React from 'react'
import { Link, NavLink } from 'react-router-dom'


export default function Mynavbar() {
  return <div className='navv p-4 fixed-top'>
    <ul className='d-flex gap-4 list-unstyled justify-content-between container'>
      <li className='logo'><Link to="home">START FRAMEWORK</Link></li>
    <li className='d-flex gap-4 fs-6 text-white '>
      <li><NavLink NavLink to="about"><b>About</b></NavLink></li>
      <li><NavLink to="portfolio"><b>Portfolio</b></NavLink></li>
      <li><NavLink to="contact"><b>Contact</b></NavLink></li>
    </li>
    </ul>

  </div>
}
