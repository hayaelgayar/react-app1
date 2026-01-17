import React from 'react'

export default function Footer() {
  return <div className='footer'>
  <div className='foot container-fluid p-5 '>
  <div className="row">
    <div className='text-center col-4'>
    <h3>LOCATION</h3>
    <p>2215 John Daniel Drive</p>
    <p>Clark, MO 65243</p>
  </div>
  
  <div className='col-4 text-center'>
<h3>AROUND THE WEB</h3>
<div className="icons">
  <div className='icon-box'><i className="fa-brands fa-facebook icon mx-1"></i></div>
<div className="icon-box">
  <i className="fa-brands fa-twitter icon mx-1 "></i>
</div>
<div className="icon-box">
  <i className="fa-brands fa-linkedin-in icon mx-1"></i>
</div>
<div className="icon-box">
  <i className="fa-solid fa-globe icon mx-1"></i></div>
</div>

  </div>
    <div className="col-4 text-center">
    <h2>ABOUT FREELANCER</h2>
    <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>

  </div>
  </div>

  </div>
  <div className='text-center copy container-fluid text-white p-4'>
  <p>Copyright © Your Website 2021</p>
</div>
  
  </div>
}
