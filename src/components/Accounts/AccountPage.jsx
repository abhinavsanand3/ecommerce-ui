import React, { useState, useEffect } from "react";
import "./AccountPage.css";
import UserDetails from "./UserDetails/UserDetails";
import { useAuth } from "../../context/AuthContext"; 
import AccountOverviewPage from "./AccountOverview/AccountOverviewPage";
import OrdersPage from "./Orders/OrdersPage";

export const TABS = {
  USER_DETAILS: "USER_DETAILS",
  ORDERS: "ORDERS",
  PAYMENT_DETAILS: "PAYMENT_DETAILS",
};

const AccountPage = ({ initialTab, onTabChange }) => {
  const [activeTab, setActiveTab] = useState(initialTab || TABS.USER_DETAILS);
  const { token } = useAuth();

  // Update active tab when initialTab prop changes (from navbar menu)
  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Notify parent when tab changes internally
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (onTabChange) {
      onTabChange(tab);
    }
  };

  return (
    <div className="accounts-container">
      <div className="options-panel">
        <h3
          className={`option ${activeTab === TABS.USER_DETAILS ? "active" : ""}`}
          onClick={() => handleTabChange(TABS.USER_DETAILS)}
        >
          User Details
        </h3>

        <h3
          className={`option ${activeTab === TABS.ORDERS ? "active" : ""}`}
          onClick={() => handleTabChange(TABS.ORDERS)}
        >
          Orders
        </h3>

        <h3
          className={`option ${activeTab === TABS.PAYMENT_DETAILS ? "active" : ""}`}
          onClick={() => handleTabChange(TABS.PAYMENT_DETAILS)}
        >
          Payment Details
        </h3>
      </div>

      <div className="content-panel">
        {activeTab === TABS.USER_DETAILS && <AccountOverviewPage />}

        {activeTab === TABS.ORDERS && <OrdersPage />}

        {activeTab === TABS.PAYMENT_DETAILS && (
          <div className="static-content">Payment Details (coming soon)</div>
        )}
      </div>
    </div>
  );
};

export default AccountPage;
