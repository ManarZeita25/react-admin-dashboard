import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import PageHeader from "../../PageHeader";
type Member = {
  role: string;
};

type RoleData = {
  name: string;
  value: number;
};

export default function RolePieChart() {
  const [data, setData] = useState<RoleData[]>([]);

  useEffect(() => {
    fetch("http://localhost:3002/team")
      .then((res) => res.json())
      .then((res: Member[]) => {
        const count: Record<string, number> = {};

        res.forEach((item) => {
          count[item.role] = (count[item.role] || 0) + 1;
        });

        const formatted = Object.keys(count).map((key) => ({
          name: key,
          value: count[key],
        }));

        setData(formatted);
      });
  }, []);

  const COLORS = ["#6366f1", "#22c55e", "#f59e0b"];

  return (
    <div className="h-800px w-full">
      <PageHeader title="Team Roles" subtitle="Distribution of Roles" />
      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={120}
            label
          >
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
