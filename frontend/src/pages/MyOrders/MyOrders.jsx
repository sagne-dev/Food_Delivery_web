import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { StoreContext } from "../../context/StoreContext";

const statusClass = {
  "Order Placed": "placed",
  "Preparing": "preparing",
  "Out for Delivery": "delivery",
  "Delivered": "delivered",
  "Cancelled": "cancelled",
};

const MyOrders = () => {
  const { token, backendUrl } = useContext(StoreContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await axios.post(`${backendUrl}/api/order/userorders`, {}, { headers: { token } });
      if (res.data.success) setOrders(res.data.data);
    } catch {
      toast.error("Error fetching your orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchOrders();
  }, [token]);

  if (!token) {
    return <p className="empty-state">Please sign in to view your orders.</p>;
  }

  return (
    <div className="my-orders">
      <h1>My Orders</h1>
      {loading && <p>Loading your orders...</p>}
      {!loading && orders.length === 0 && <p className="empty-state">You haven't placed any orders yet.</p>}
      {orders.map((order) => (
        <div className="order-card" key={order._id}>
          <div style={{ flex: 2, minWidth: 220 }}>
            <p>{order.items.map((it) => `${it.name} x${it.quantity}`).join(", ")}</p>
          </div>
          <p style={{ flex: 1 }}>{order.amount} ETB</p>
          <p style={{ flex: 1 }}>{order.payment ? "✅ Paid" : "❌ Pending"}</p>
          <span className={`order-status-pill ${statusClass[order.status] || ""}`}>{order.status}</span>
          <p style={{ flex: 1, color: "#888", fontSize: 13 }}>{new Date(order.date).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
};

export default MyOrders;
