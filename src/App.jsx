import React from 'react'
import{Routes, Route} from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import WelcomePage from './pages/WelcomePage'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<LoginPage/>}/>
      <Route path='/welcome' element={<WelcomePage/>}/>
    </Routes>
  )
}

export default App