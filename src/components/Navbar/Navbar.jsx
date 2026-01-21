import React, { useState } from 'react'
import "./Navbar.css"
import { FiHome, FiShoppingCart, FiUser, FiLogOut, FiUser as FiUserIcon, FiPackage, FiCreditCard, FiChevronDown } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { TABS } from "../Accounts/AccountPage";


const Navbar = ({ onNavigate }) => {
    const {token, user, loadingUser, setToken} = useAuth();
    const [showUserMenu, setShowUserMenu] = useState(false);
    
    const handleHomeClick = () => {
        if (token && onNavigate) {
            onNavigate("home");
        }
    };

    const handleProfileClick = () => {
        if (token && onNavigate) {
            onNavigate("account");
            setShowUserMenu(false);
        }
    };

    const handleAccountTabClick = (tab) => {
        if (token && onNavigate) {
            onNavigate("account", tab);
            setShowUserMenu(false);
        }
    };

    const handleLogout = () => {
        setToken(null); // This will clear token and user data
        setShowUserMenu(false);
        // Navigation to login page happens automatically via App.jsx condition
    };

    // Get display name: prefer fullName, then firstName + lastName, then username, then fallback
    const getDisplayName = () => {
        if (!token) return "Guest";
        if (loadingUser) return "Loading...";
        if (user?.fullName) return user.fullName;
        if (user?.firstName || user?.lastName) {
            return `${user.firstName || ""} ${user.lastName || ""}`.trim();
        }
        if (user?.username) return user.username;
        return "User";
    };

  return (
    <div className='container-nav'>
        <div 
            className='child-nav' 
            onClick={handleHomeClick} 
            style={{ cursor: token ? 'pointer' : 'default' }}
            title={token ? "Go to Home" : ""}
        >
            <FiHome size={40} />
        </div>
        <div className="nav-center">
            Welcome, {getDisplayName()}
        </div>
        <div 
            className='child-nav'
            title="Shopping Cart"
        >
            <FiShoppingCart size={40} />
        </div>
        <div 
            className='child-nav user-menu-container' 
            onMouseEnter={() => token && setShowUserMenu(true)}
            onMouseLeave={() => setShowUserMenu(false)}
            onClick={handleProfileClick} 
            style={{ cursor: token ? 'pointer' : 'default' }}
            title={token ? "View Profile" : ""}
        >
            <FiUser size={40} />
            {token && showUserMenu && (
                <div 
                    className="user-dropdown-menu"
                    onMouseEnter={() => setShowUserMenu(true)}
                    onMouseLeave={() => setShowUserMenu(false)}
                >
                    <div className="dropdown-menu-header">
                        <FiUserIcon className="dropdown-icon" />
                        <span className="dropdown-header-text">My Account</span>
                    </div>
                    <div className="dropdown-divider"></div>
                    <div 
                        className="dropdown-menu-item"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleAccountTabClick(TABS.USER_DETAILS);
                        }}
                    >
                        <FiUserIcon className="dropdown-item-icon" />
                        <span>User Details</span>
                    </div>
                    <div 
                        className="dropdown-menu-item"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleAccountTabClick(TABS.ORDERS);
                        }}
                    >
                        <FiPackage className="dropdown-item-icon" />
                        <span>Orders</span>
                    </div>
                    <div 
                        className="dropdown-menu-item"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleAccountTabClick(TABS.PAYMENT_DETAILS);
                        }}
                    >
                        <FiCreditCard className="dropdown-item-icon" />
                        <span>Payment Details</span>
                    </div>
                    <div className="dropdown-divider"></div>
                    <div 
                        className="dropdown-menu-item logout-item"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleLogout();
                        }}
                    >
                        <FiLogOut className="dropdown-item-icon" />
                        <span>Logout</span>
                    </div>
                </div>
            )}
        </div>
        {token && (
            <div 
                className='child-nav logout-btn' 
                onClick={handleLogout} 
                style={{ cursor: 'pointer' }}
                title="Logout"
            >
                <FiLogOut size={40} />
            </div>
        )}
    </div>
  )
}

export default Navbar