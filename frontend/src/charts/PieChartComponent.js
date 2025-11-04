import React, { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Tooltip
} from "recharts";

const data = [
  { name: "Total Income", value: 4000 },
  { name: "Max Income", value: 3000 },
  { name: "Total Expense", value: 2000 },
  { name: "Min Income", value: 1000 },
  { name: "Min Expense", value: 500 },
  { name: "Max Expense", value: 2500 }
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8A2BE2", "#FF1493"];

export default function PieChartComponent() {
  const [hiddenKeys, setHiddenKeys] = useState([]);

  const handleLegendClick = (entry) => {
    if (hiddenKeys.includes(entry.value)) {
      setHiddenKeys(hiddenKeys.filter((key) => key !== entry.value));
    } else {
      setHiddenKeys([...hiddenKeys, entry.value]);
    }
  };

  const CustomLegend = ({ payload }) => (
  <ul style={{
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "15px"
  }}>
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


  const filteredData = data.map((item) =>
    hiddenKeys.includes(item.name) ? { ...item, value: 0 } : item
  );

  return (
    <PieChart width={500} height={450}>
  <Pie
    data={filteredData}
    dataKey="value"
    nameKey="name"
    cx="50%"
    cy="45%" 
    outerRadius={150}
    label
  >
    {data.map((entry, index) => (
      <Cell
        key={`cell-${index}`}
        fill={COLORS[index % COLORS.length]}
      />
    ))}
  </Pie>
  <Tooltip />
  <Legend
    content={<CustomLegend />}
    verticalAlign="bottom"
    align="center"
    wrapperStyle={{ marginTop: 20 }} 
  />
</PieChart>

  );
}
