import React, { useEffect, useState } from "react";
import axios from "axios";

const RecentHistory = ({ userid }) => {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        if (!userid) return;

        const fetchHistory = async () => {
            try {
                const res = await axios.get(`http://localhost:3000/history/recent/${userid}`);
               
                const latestFive = res.data.slice(-5).reverse();
                setHistory(latestFive);
            } catch (err) {
                console.error("Error fetching history", err);
            }
        };

        fetchHistory();
    }, [userid]);

    return (
        <div style={{ padding: "20px" }}>
            <h3 style={{ marginBottom: "15px" }}>Recent History</h3>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
                    gap: "10px"
                }}
            >
                {history.map((item, index) => (
                    <div
                        key={index}
                        style={{
                            background: "#fff",
                            borderRadius: "8px",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                            padding: "10px",
                            textAlign: "center",
                            fontSize: "14px",
                            fontWeight: "500"
                        }}
                    >
                        <div>{item.title}</div>
                        <div
                            style={{
                                fontWeight: "bold",
                                color: item.type === "income" ? "green" : "red"
                            }}
                        >
                            ₹{item.amount}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentHistory;
