import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AppRoute from './routes/AppRoute'
import { ToastContainer } from 'react-toastify'


function App() {
  

  return (
    <>
    <ToastContainer position="top-right" autoClose={3000}/>

    <AppRoute/>
    </>
  )
}

export default App
