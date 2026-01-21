import React from "react";
import "./AccountOverviewPage.css";

import UserDetails from "../UserDetails/UserDetails";
import AddressesPage from "../Addresses/AddressesPage"; // adjust path
// (optional) if UserDetails needs token too, pass it the same way

export default function AccountOverviewPage({ token }) {
  return (
    <div className="account-overview">
      <div className="account-grid">
        <section className="account-panel">
          <div className="panel-header">
            <h2>User Details</h2>
          </div>
          <div className="panel-body">
            <UserDetails token={token} />
          </div>
        </section>

        <section className="account-panel">
          <div className="panel-header">
            <h2>Addresses</h2>
          </div>
          <div className="panel-body">
            <AddressesPage token={token} />
          </div>
        </section>
      </div>
    </div>
  );
}
