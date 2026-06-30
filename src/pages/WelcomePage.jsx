import React from 'react'
import { Link } from 'react-router-dom'
import '../css-styling/WelcomePage.css'

const WelcomePage = () => {
  return (
    
    <div className='welcome-page'> 
      <div className='welcome-container'>
        <h1 className='welcome-title'>Welcome People</h1>
        <p className='welcome-subtitle'>You have successfully logged in</p>
        <Link to= "/" className='welcome-link'>Back to Login</Link>
      </div>
    </div>
  )
}

export default WelcomePage