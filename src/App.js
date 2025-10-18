import React from 'react'
import Navbar from './components/Navbar/Navbar'
import SubNavbar from './components/SubNavbar/SubNavbar';
import Home from './pages/Home';
import SignUp from './components/LoginSignUp/SignUp'
import Login from './components/LoginSignUp/Login';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/" element={<Home/>} />
      </Routes>
    </Router>
  );
}

export default App