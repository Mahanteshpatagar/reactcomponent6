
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





 
 const PaymentCard = () => {
 
 

 
  return (
     <div className="first">
        <div className="A2">
            <div className="b1"><img src={apple}/></div>
            <div className="b2">
                <button className='H1'>0</button>
                <button className='H2'>1</button>
                <button className='H3'>:</button>
                <button className='H4'>1</button>
                <button className='H5'>9</button>
            </div>
        </div>
        <div className="A3">
            <div className="b3"><a>Card Number</a><p>Enter the 16-digit card number on the card</p></div>
            <div className="b4"><button><img src={apple}/>Edit</button></div>
        </div>
        <div className="A4">
            <div className="b5"><img src={apple}/></div>
            <div className="b6">
                <div className="i1"><a>2412  -</a></div>
                <div className="i2"><a>7512  -</a></div>
                <div className="i3"><a>3412  -</a></div>
                <div className="i4"><a>3456</a></div>
                <div className="i5"></div>
            </div>
            <div className="b7"><img src={apple}/></div>
        </div>
        <div className="A5">
            <div className="b8"><a>CVV Number</a><p>Enter the 3 or 4 digit number on the card</p></div>
            <div className="b9">
                <div className="g1">327</div>
                <div className="g2"><img src={apple}/></div>
            </div>
        </div>
        <div className="A6">
            <div className="b10"><a>Expiry Date</a><p>Enter the expiration date of the card</p></div>
            <div className="b11">
                <div className="h1"><button>09</button></div>
                <div className="h2">/</div>
                <div className="h3"><button>22</button></div>
            </div>
        </div>
        <div className="A7">
            <div className="b12"><a>Password</a><p>Enter your Dynamic password</p></div>
            <div className="b13">
                <div className="f1"><a>. . . . . . . . . . . .</a></div>
                <div className="f2"><img src={apple}/></div>
            </div>
        </div>
        <div className="A8">
            <button>Play Now</button>
        </div>
    </div>
    
  )
}
 export default PaymentCard