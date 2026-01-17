import React from 'react'

export default function Contact() {
  return <div className='contact port d-flex justify-content-center flex-column align-items-center  '>
   <h1>CONTACT SECTION</h1>
  <div className='d-flex'>
  <div className='line'></div>
  <i className="fa-solid fa-star "></i>
  <div className='line'></div>
</div>
<br /><br />
<form className='d-flex flex-column  align-items-start ' action="">
  <div className="input-box">
    <input type="text" placeholder="userName"/>
  </div>
  <div className="input-box">
    <input type="number" placeholder='userAge' />
  </div>
  <div className="input-box">
    <input type="email" placeholder='userEmail'/>
  </div>
 <div className="input-box">
   <input type="password" placeholder='userPassword' />
 </div>
  <br />
  <button className='d-block p-2 text-white bg-blue' type='submit'> send Message</button>
</form>

<br />
  </div>
}
