import axios from "axios";
import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend
);

function App() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    // Create socket connection
    const socket = io("http://localhost:5000");

    // Fetch initial data
    axios
      .get("http://localhost:5000/api/data")
      .then((res) => {
        setTransactions(res.data);
      })
      .catch((err) => console.error(err));

    // Listen for real-time updates
    socket.on("new_transaction", (data) => {
      setTransactions((prev) => [...prev, data]);
    });

    // Cleanup properly
    return () => {
      socket.disconnect();
    };
  }, []);

  const chartData = {
    labels: transactions.map((t) => t.date),
    datasets: [
      {
        label: "Spending",
        data: transactions.map((t) => t.amount),
        borderColor: "blue",
        fill: false,
      },
    ],
  };

  return (
    <div style={{ width: "800px", margin: "50px auto" }}>
      <h2>Real-Time Financial Dashboard</h2>
      <Line data={chartData} />
    </div>
  );
}

export default App;
