import { useState } from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import dayjs from "dayjs";

export default function Charts({ incomelist = [], expenselist = [] }) {
  const [hiddenKeys, setHiddenKeys] = useState([]);

  const handleLegendClick = (entry) => {
    if (hiddenKeys.includes(entry.value)) {
      setHiddenKeys(hiddenKeys.filter((key) => key !== entry.value));
    } else {
      setHiddenKeys([...hiddenKeys, entry.value]);
    }
  };


  const allDates = [
    ...new Set([...incomelist, ...expenselist].map((t) => t.date).filter(Boolean))
  ].sort((a, b) => new Date(a) - new Date(b));

  const chartData = allDates.map((date) => ({
    date: dayjs(date).format("YYYY-MM-DD"),
    income: hiddenKeys.includes("Income")
      ? 0
      : incomelist
          .filter((t) => t.date === date)
          .reduce((sum, t) => sum + (Number(t.amount) || 0), 0),
    expense: hiddenKeys.includes("Expense")
      ? 0
      : expenselist
          .filter((t) => t.date === date)
          .reduce((sum, t) => sum + (Number(t.amount) || 0), 0)
  }));

 
  const CustomLegend = ({ payload }) => (
    <ul
      style={{
        listStyle: "none",
        padding: 0,
        margin: 0,
        display: "flex",
        gap: "15px",
        justifyContent: "center"
      }}
    >
      {payload.map((entry, index) => (
        <li
          key={`item-${index}`}
          style={{
            cursor: "pointer",
            color: entry.color,
            textDecoration: hiddenKeys.includes(entry.value)
              ? "line-through"
              : "none"
          }}
          onClick={() => handleLegendClick(entry)}
        >
          {entry.value}
        </li>
      ))}
    </ul>
  );

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend content={<CustomLegend />} />
        <Line
          type="monotone"
          dataKey="income"
          stroke="#00C49F"
          name="Income"
        />
        <Line
          type="monotone"
          dataKey="expense"
          stroke="#FF4C4C"
          name="Expense"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
