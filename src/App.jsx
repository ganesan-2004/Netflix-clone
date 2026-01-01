import React from 'react'
import ReactDOM from 'react-dom/client'
import Home from './Pages/Home/Home'
import { Routes,Route } from 'react-router-dom'
import Login from './Pages/Login/Login.jsx'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/'element={<Home/>}/>
        <Route path='/Login'element={<Login/>}/>
      </Routes>
      
    </div>
  )
}

export default App
