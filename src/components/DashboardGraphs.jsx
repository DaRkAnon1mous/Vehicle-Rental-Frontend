import React from "react";
import { ResponsiveContainer, PieChart, Pie, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";

const orange = "#f57c22";
const blue = "#4f5eff";
const green = "#4fd18b";
const red = "#e74c3c";

export const UserPie = ({ users, renters }) => {
  const data = [
    { name: "Users", value: users - renters, color: blue },
    { name: "Renters", value: renters, color: orange },
  ];
  return (
    <ResponsiveContainer width="100%" height={170}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
};

export const VehicleBar = ({ booked, available }) => {
  const data = [
    { name: "Booked", value: booked, color: red },
    { name: "Available", value: available, color: green },
  ];
  return (
    <ResponsiveContainer width="100%" height={170}>
      <BarChart data={data}>
        <XAxis dataKey="name" stroke="#888" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value">
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};