import React from 'react'

export default function Portfolio() {
  return <div className='port text-center '>
 
<div className='d-flex flex-column justify-content-center align-items-center'>
 <h1>PORTFOLIO COMPONENT</h1>
  <div className='d-flex'>
  <div className='line'></div>
  <i className="fa-solid fa-star "></i>
  <div className='line'></div>
</div>
</div>

<br />
<div className="container ">
  <div className="row">
    <div className="col-4 my-2 portfolio ">
      <div className="img-wrapper position-relative">
        <img src="/img/imgi_1_poert1.png" alt="" className='w-100 d-block' />
      <div className="layer bg-blue">
        <i class="text-white fa-solid fa-plus fa-6x"></i>
      </div></div>   </div>
    <div className="col-4 my-2 portfolio">
      <div className="img-wrapper">
        <img src="/img/imgi_2_port2.png" alt="" />
       <div className="layer bg-blue">
        <i class="text-white fa-solid fa-plus fa-6x"></i>
      </div>
      </div>
    </div>
    <div className="col-4 my-2 portfolio">
     <div className="img-wrapper">
       <img src="/img/imgi_3_port3.png" alt="" />
       <div className="layer bg-blue">
        <i class="text-white fa-solid fa-plus fa-6x"></i>
      </div>
     </div>
    </div>
    <div className="col-4 my-2 portfolio">
     <div className="img-wrapper">
       <img src="/img/imgi_1_poert1.png" alt="" />
       <div className="layer bg-blue">
        <i class="text-white fa-solid fa-plus fa-6x"></i>
      </div>
     </div>
    </div>
    <div className="col-4 my-2 portfolio">
      <div className="img-wrapper">
        <img src="/img/imgi_2_port2.png" alt="" />
       <div className="layer bg-blue">
        <i class="text-white fa-solid fa-plus fa-6x"></i>
      </div>
      </div>
    </div>
    <div className="col-4 my-2 portfolio">
     <div className="img-wrapper">
       <img src="/img/imgi_3_port3.png" alt="" />
       <div className="layer bg-blue">
        <i class="text-white fa-solid fa-plus fa-6x"></i>
      </div>
     </div>
    </div>
  </div>
</div>
  </div>
}
