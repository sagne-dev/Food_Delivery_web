import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { backendUrl } from "../../App";

const statusOptions = ["Order Placed", "Preparing", "Out for Delivery", "Delivered", "Cancelled"];

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${backendUrl}/api/order/list`, { headers: { token } });
      if (res.data.success) setOrders(res.data.data);
    } catch {
      toast.error("Error fetching orders");
    }
  };

  const updateStatus = async (orderId, status) => {
    try {
      const res = await axios.post(`${backendUrl}/api/order/status`, { orderId, status }, { headers: { token } });
      if (res.data.success) {
        toast.success("Status updated");
        fetchOrders();
      }
    } catch {
      toast.error("Error updating status");
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  return (
    <div>
      <h1>Orders ({orders.length})</h1>
      <table>
        <thead>
          <tr><th>Items</th><th>Address / Phone</th><th>Amount</th><th>Payment</th><th>Status</th></tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>{order.items.map((it) => `${it.name} x${it.quantity}`).join(", ")}</td>
              <td>{order.address?.street}, {order.address?.city} <br /> {order.phone}</td>
              <td>{order.amount} ETB</td>
              <td>{order.payment ? "✅ Paid" : "❌ Pending"}</td>
              <td>
                <select className="status-select" value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)}>
                  {statusOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
