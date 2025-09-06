import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Route,Routes, useNavigate } from 'react-router-dom'
import { BrowserRouter } from 'react-router-dom'
import MedicalDashboard from './components/pharmacy'
import { Navigate } from 'react-router-dom'
import Home from './components/home'
import './App.css'

function App() {


  return(

    <BrowserRouter>

       <Routes>
            <Route path='/home' element={<Home />} />
            <Route path = '/pharmacy' element = {<MedicalDashboard/>} /> 
       </Routes>
    </BrowserRouter>

  )

}
export default App
