//
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import { Cell } from "recharts";
import PageHeader from "../../PageHeader";
type Member = {
  id: string;
  firstName: string;
  lastName: string;
  salary: number;
  name?: string;
};

export default function TopSalariesChart() {
  const [data, setData] = useState<Member[]>([]);

  useEffect(() => {
    fetch("http://localhost:3002/team")
      .then((res) => res.json())
      .then((res) => {
        const sorted = res
          .map((item: Member) => ({
            ...item,
            name: `${item.firstName} ${item.lastName}`,
          }))
          .sort((a: Member, b: Member) => b.salary - a.salary)
          .slice(0, 5);

        setData(sorted);
      });
  }, []);

  return (
    <div className="h-800px w-full">
      <PageHeader title="TEAM SALARIES" subtitle="Top 5 Highest Salaries" />
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Bar
            dataKey="salary"
            radius={[6, 6, 0, 0]}
            barSize={30}
            fill="#8884d8"
          >
            {/* 💡 Value label*/}
            <LabelList dataKey="salary" position="top" />

            {/* change color based on salary */}
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.salary >= 15000 ? "#22c55e" : "#f59e0b"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
