import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { backendUrl } from "../../App";

const COLORS = ["#d0342c", "#f0a13b", "#3b82f6", "#1a7f37", "#8b5cf6"];

const Dashboard = ({ token }) => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`${backendUrl}/api/admin/stats`, { headers: { token } });
        if (res.data.success) setStats(res.data.data);
      } catch {
        toast.error("Error fetching dashboard stats");
      }
    };
    fetchStats();
  }, []);

  if (!stats) return <p>Loading dashboard...</p>;

  const pieData = stats.statusCounts.map((s) => ({ name: s._id, value: s.count }));

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="card-grid">
        <div className="stat-card"><div className="label">Total Orders</div><div className="value">{stats.totalOrders}</div></div>
        <div className="stat-card"><div className="label">Total Revenue</div><div className="value money">{stats.totalRevenue} ETB</div></div>
        <div className="stat-card"><div className="label">Menu Items</div><div className="value">{stats.totalFoodItems}</div></div>
        <div className="stat-card"><div className="label">Registered Customers</div><div className="value">{stats.totalUsers}</div></div>
      </div>

      <h2>Orders by Status</h2>
      <div style={{ background: "#fff", borderRadius: 12, padding: 20, maxWidth: 500, marginBottom: 30 }}>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={100} label>
              {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <h2>Recent Orders</h2>
      <table>
        <thead><tr><th>Items</th><th>Amount</th><th>Payment</th><th>Status</th></tr></thead>
        <tbody>
          {stats.recentOrders.map((o) => (
            <tr key={o._id}>
              <td>{o.items.map((it) => it.name).join(", ")}</td>
              <td>{o.amount} ETB</td>
              <td>{o.payment ? "✅ Paid" : "❌ Pending"}</td>
              <td>{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;
