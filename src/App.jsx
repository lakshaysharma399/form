import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Routes, Route, BrowserRouter, Form } from "react-router-dom"
import Home from './pages/Home'
import About from './pages/About'
import UserForm from './pages/UserForm'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>

      <BrowserRouter>

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/About' element={<About />} />
          <Route path='/Form' element={<UserForm />} />

        </Routes>




      </BrowserRouter>






    </>
  )
}

export default App
