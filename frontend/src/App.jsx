import React,{useState} from 'react'
import Navbar from './components/Navbar'
import { useEffect } from 'react';
import { BrowserRouter as Router , Routes ,Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Nav from './components/Nav';
import "./App.css";
import Auth from './components/Auth';

const App = () => { 
  
  const current_theme =localStorage.getItem('current_theme');

  const [theme, setTheme] =useState(current_theme? current_theme : 'light');
  useEffect(()=>{localStorage.setItem('current_theme',theme);},[theme])

  return (
    <Router>

       <div className={`container ${theme}`}>
          <Navbar theme={theme} setTheme={setTheme}/>
          
          <ToastContainer position="top-center"/>
         
        
        <Routes>

        <Route path='/'  element={<Auth/>}/>
        <Route path='/auth'  element={<Nav />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      </div>
    </Router>
    
  )
}

export default App