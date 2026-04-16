import { useState } from 'react'
import './app.css'
import Header from './layout/header'
import Footer from './layout/footer'
import { Route, Routes } from 'react-router'
import MainPage from './pages/MainPage'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'


function App() {
 

  return (
    <>
     <Header />

    <main>

    <Routes>
      <Route path='/' element={<MainPage/>} />
      <Route path='/contacts' element={<ContactPage/>} />
      <Route path='/about' element={<AboutPage />} />
      <Route path='*' element={<NotFoundPage/>} />
    </Routes>

    </main>

     <Footer />
    </>
  )
}

export default App
