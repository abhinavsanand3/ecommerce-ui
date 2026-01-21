import React from 'react'
import { useState, useEffect } from "react";
import Navbar from './components/Navbar/Navbar'
import "./App.css"
import Form from './components/Form/Form'
import { useAuth } from "./context/AuthContext";
import AccountPage from "./components/Accounts/AccountPage"
import HomePage from "./components/HomePage/HomePage"
import ChatBar from "./components/ChatBar/ChatBar"


const App = () => {
  const [mode, setMode] = useState("login");
  const [currentPage, setCurrentPage] = useState("home");
  const [accountTab, setAccountTab] = useState(null);
  const {token, setToken} = useAuth();

  const handleNavigation = (page, tab = null) => {
    setCurrentPage(page);
    if (tab) {
      setAccountTab(tab);
    }
  };

  // Reset to home page when token is cleared (logout)
  useEffect(() => {
    if (!token) {
      setCurrentPage("home");
    }
  }, [token]);

  return (
    <div className='container'>
      <Navbar onNavigate={handleNavigation}></Navbar>
      {token=="" || token==null? (
        <Form 
        mode={mode}
        onSwitch={(data) => {
          if (data?.switchTo === "register") setMode("register");
          if (data?.switchTo === "login") setMode("login");
        }} 
        onSuccess={res=>{
          console.log(res);
          setToken(res?.accessToken);
          setCurrentPage("home"); // Navigate to home after login
        }}></Form>
      ):(
        currentPage === "home" ? <HomePage></HomePage> : <AccountPage initialTab={accountTab} onTabChange={setAccountTab}></AccountPage>
      )}
      <ChatBar />
    </div>
  )
}

export default App