import React from "react";
import "./OrdersPage.css";
import { FiPackage, FiTruck, FiCheckCircle, FiClock } from "react-icons/fi";

// Dummy orders data
const DUMMY_ORDERS = [
  {
    id: "ORD-2024-001",
    date: "2024-01-15",
    status: "delivered",
    total: 249.99,
    items: [
      { name: "Wireless Headphones", quantity: 1, price: 129.99 },
      { name: "USB-C Cable", quantity: 2, price: 15.00 },
      { name: "Phone Case", quantity: 1, price: 24.99 },
    ],
    shippingAddress: "123 Main St, New York, NY 10001",
    trackingNumber: "TRK123456789",
  },
  {
    id: "ORD-2024-002",
    date: "2024-01-20",
    status: "shipped",
    total: 89.50,
    items: [
      { name: "Laptop Stand", quantity: 1, price: 59.99 },
      { name: "Wireless Mouse", quantity: 1, price: 29.51 },
    ],
    shippingAddress: "123 Main St, New York, NY 10001",
    trackingNumber: "TRK987654321",
  },
  {
    id: "ORD-2024-003",
    date: "2024-01-25",
    status: "processing",
    total: 159.99,
    items: [
      { name: "Smart Watch", quantity: 1, price: 159.99 },
    ],
    shippingAddress: "123 Main St, New York, NY 10001",
    trackingNumber: null,
  },
  {
    id: "ORD-2024-004",
    date: "2024-02-01",
    status: "delivered",
    total: 45.98,
    items: [
      { name: "Keyboard", quantity: 1, price: 34.99 },
      { name: "Mouse Pad", quantity: 1, price: 10.99 },
    ],
    shippingAddress: "123 Main St, New York, NY 10001",
    trackingNumber: "TRK456789123",
  },
  {
    id: "ORD-2024-005",
    date: "2024-02-05",
    status: "processing",
    total: 299.99,
    items: [
      { name: "Gaming Monitor", quantity: 1, price: 299.99 },
    ],
    shippingAddress: "123 Main St, New York, NY 10001",
    trackingNumber: null,
  },
];

const getStatusIcon = (status) => {
  switch (status) {
    case "delivered":
      return <FiCheckCircle className="status-icon delivered" />;
    case "shipped":
      return <FiTruck className="status-icon shipped" />;
    case "processing":
      return <FiClock className="status-icon processing" />;
    default:
      return <FiPackage className="status-icon" />;
  }
};

const getStatusLabel = (status) => {
  return status.charAt(0).toUpperCase() + status.slice(1);
};

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export default function OrdersPage() {
  return (
    <div className="orders-page">
      <div className="orders-container">
        <div className="orders-header">
          <h1 className="orders-title">My Orders</h1>
          <p className="orders-subtitle">
            Track and manage your order history
          </p>
        </div>

        {DUMMY_ORDERS.length === 0 ? (
          <div className="orders-empty">
            <FiPackage size={64} className="empty-icon" />
            <h2>No orders yet</h2>
            <p>When you place an order, it will appear here.</p>
          </div>
        ) : (
          <div className="orders-list">
            {DUMMY_ORDERS.map((order) => (
              <div key={order.id} className="order-card">
                <div className="order-card-header">
                  <div className="order-info">
                    <div className="order-id">
                      <FiPackage className="order-icon" />
                      <span>Order {order.id}</span>
                    </div>
                    <div className="order-date">{formatDate(order.date)}</div>
                  </div>
                  <div className="order-status-badge">
                    {getStatusIcon(order.status)}
                    <span className={`status-text status-${order.status}`}>
                      {getStatusLabel(order.status)}
                    </span>
                  </div>
                </div>

                <div className="order-items">
                  {order.items.map((item, index) => (
                    <div key={index} className="order-item">
                      <div className="item-info">
                        <span className="item-name">{item.name}</span>
                        <span className="item-quantity">Qty: {item.quantity}</span>
                      </div>
                      <span className="item-price">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <div className="order-meta">
                    <div className="meta-item">
                      <span className="meta-label">Shipping to:</span>
                      <span className="meta-value">{order.shippingAddress}</span>
                    </div>
                    {order.trackingNumber && (
                      <div className="meta-item">
                        <span className="meta-label">Tracking:</span>
                        <span className="meta-value tracking-number">
                          {order.trackingNumber}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="order-total">
                    <span className="total-label">Total:</span>
                    <span className="total-amount">${order.total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="order-actions">
                  <button className="btn btn-secondary">View Details</button>
                  {order.status === "delivered" && (
                    <button className="btn btn-primary">Reorder</button>
                  )}
                  {order.status === "shipped" && (
                    <button className="btn btn-primary">Track Order</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}