import { useEffect, useState } from "react";
import Charts from "../charts/Charts";
import TransactionTable from "./RecentHistory";
import PieOverview from "../charts/PieChartComponent";
import { jwtDecode } from "jwt-decode";
import "../css/dash.css";

export default function Dashboard() {
  const [incomelist, setincomelist] = useState([]);
  const [expenselist, setexpenselist] = useState([]);
  const [userid, setuserid] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      console.warn("No token found, redirect to login or show message.");
      setLoading(false);
      return;
    }

    let decoded;
    try {
      decoded = jwtDecode(token);
    } catch (err) {
      console.error("Invalid token:", err);
      setLoading(false);
      return;
    }

    setuserid(decoded.id);

    Promise.all([
      fetch("http://localhost:3000/users/get-income", {
        headers: { Authorization: `Bearer ${token}`, cache: "no-store" },
      })
        .then((res) => res.json())
        .then((data) => setincomelist(Array.isArray(data.data) ? data.data : []))
        .catch(() => setincomelist([])),

      fetch("http://localhost:3000/users/get-expense", {
        headers: { Authorization: `Bearer ${token}`, cache: "no-store" },
      })
        .then((res) => res.json())
        .then((data) => setexpenselist(Array.isArray(data.data) ? data.data : []))
        .catch(() => setexpenselist([])),
    ]).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (!userid) {
    return <p>Please log in to view the dashboard.</p>;
  }

  const incomeTotal = incomelist.reduce((acc, item) => acc + item.amount, 0);
  const expenseTotal = expenselist.reduce((acc, item) => acc + item.amount, 0);
  const balance = incomeTotal - expenseTotal;

  return (
    <div className="dashboard-container">
      <main className="dashboard-main">
        <h1 className="dashboard-title">All Transactions</h1>

        <div className="dashboard-grid">
          <div className="left-column">
            <Charts incomelist={incomelist} expenselist={expenselist} />

            <div className="stats-container">
              <div className="stats-row">
                <div className="stat-card income">
                  <h3>Total Income</h3>
                  <p>₹{incomeTotal.toFixed(2)}</p>
                </div>
                <div className="stat-card expense">
                  <h3>Total Expense</h3>
                  <p>₹{expenseTotal.toFixed(2)}</p>
                </div>
              </div>
              <div className="stat-card balance">
                <h3>Total Balance</h3>
                <p>₹{balance.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="right-column">
            <div className="recent-history-section">
              <TransactionTable userid={userid} />
            </div>
            <div className="overview-section">
              <h2>Spend Overview</h2>
              <PieOverview income={incomelist} expense={expenselist} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
