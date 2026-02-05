import React from 'react'
import '../App.css'
import apple from '../assets/image/apple.png'
import card from '../assets/image/card.png'
// import check from '../assets/image/check-mark.png'
// import menu from '../assets/image/menu.png'
// import paage from '../assets/image/package.png'
// import pen from '../assets/image/pen.png'
// import recipt from '../assets/image/recipt.png'
// import sim from '../assets/image/sim.png'
// import wifi from '../assets/image/wi-fi-icon.png'



const Second = () => {
  

  return (
    <>
    <div className="second">
      <div className="C1"><img src={apple}/></div>
      <div className="C2">
        <div className="C3">
          <div className="box11">
            <div className="b31"><img src={apple}/></div>
            <div className="b32">
              <div className="bb1"></div>
              <div className="bb2"></div>
            </div>
            <div className="b33"><img src={apple}/></div>
          </div>
          <div className="box14"></div>
          <div className="box12">
            <p>Janathan Michoel</p>
            <a>....    3456</a>
          </div>
          <div className="box13">
            <div className="b21"><a>09/22</a></div>
            <div className="b22"><img src={card}/></div>
          </div>
        </div>
        <div className="C4">
          <div className="D1">
            <div className="E1">Company</div>
            <div className="E2"><img src={apple}/><a>Apple</a></div>
          </div>
          <div className="D2">
            <div className="E3">Order Number</div>
            <div className="E4"><a>1266201</a></div>
          </div>
          <div className="D3">
            <div className="E5">Product</div>
            <div className="E6"><a>MackBook Air</a></div>
          </div>
          <div className="D4">
            <div className="E7">VAT(20%)</div>
            <div className="E8"><a>$100.00</a></div>
          </div>
        </div>
      </div>
      <div className="C5">
        <div className="box1">
          <p>You have to Pay</p>
          <a>549.99 USD</a>
          </div>
        <div className="box2"><img src={apple}/></div>
      </div>
    </div>
    </>
  )
}

export default Second