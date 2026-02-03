import React from 'react'
import '../App.css'
import apple from '../assets/image/apple.png'
import card from '../assets/image/card.png'
import check from '../assets/image/check-mark.png'
import menu from '../assets/image/menu.png'
import paage from '../assets/image/package.png'
import pen from '../assets/image/pen.png'
import recipt from '../assets/image/recipt.png'
import sim from '../assets/image/sim.png'
import wifi from '../assets/image/wi-fi-icon.png'


function payments() {
  return (
    <div className='root'>
      <div className="left">
        <div className="box1">
          <div className="box11">
            <img src={paage} alt="" />
            <h2>AceCoin</h2>
            <h2>pay</h2>
          </div>
          <div className="box12">
            <div className="box121"></div>
            <div className="box122"></div>
            <div className="box123"></div>
            <div className="box124"></div>
          </div>
        </div>
        <div className="box2"></div>
        <div className="box3"></div>
        <div className="box4"></div>
        <div className="box5"></div>
        <div className="box6"></div>
        <div className="box7"></div>

      </div>
      <div className="right"></div>
    </div>
  )
}

export default payments

