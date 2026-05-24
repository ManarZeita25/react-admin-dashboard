// admin → average salary
// manager → average salary
// user → average salary
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import PageHeader from "../../PageHeader";
type Member = {
  role: string;
  salary: number;
};

type ChartData = {
  role: string;
  avgSalary: number;
};

export default function SalaryTrendChart() {
  const [data, setData] = useState<ChartData[]>([]);

  useEffect(() => {
    fetch("http://localhost:3002/team")
      .then((res) => res.json())
      .then((res: Member[]) => {
        const groups: Record<string, { total: number; count: number }> = {};

        res.forEach((item) => {
          if (!groups[item.role]) {
            groups[item.role] = { total: 0, count: 0 };
          }

          groups[item.role].total += item.salary;
          groups[item.role].count += 1;
        });

        const formatted = Object.keys(groups).map((role) => ({
          role,
          avgSalary: Math.round(groups[role].total / groups[role].count),
        }));

        setData(formatted);
      });
  }, []);

  return (
    <div className="h-800px w-full">
      <PageHeader
        title="Team Roles"
        subtitle="Average salary distribution across team roles"
      />
      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="role" />
          <YAxis />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="avgSalary"
            stroke="#6366f1"
            strokeWidth={3}
            dot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
