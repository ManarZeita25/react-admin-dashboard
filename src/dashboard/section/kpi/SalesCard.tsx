import { Typography, Stack, Paper, Box } from "@mui/material";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

import { useEffect, useState } from "react";
import axios from "axios";

type Sales = {
  id: number;
  revenue: number;
  refund: number;
  month: string;
};

const COLORS = ["#4caf50", "#f44336"];

export default function SalesCard() {
  const [sales, setSales] = useState<Sales[]>([]);

  useEffect(() => {
    axios.get("http://localhost:3002/sales").then((res) => setSales(res.data));
  }, []);

  const totalRevenue = sales.reduce((sum, s) => sum + s.revenue, 0);
  const totalRefund = sales.reduce((sum, s) => sum + s.refund, 0);

  const success =
    totalRevenue === 0
      ? 0
      : Math.round(((totalRevenue - totalRefund) / totalRevenue) * 100);

  const chartData = [
    { name: "Revenue", value: totalRevenue },
    { name: "Refund", value: totalRefund },
  ];

  return (
    <Paper elevation={3} sx={{ minWidth: 333, p: 2, borderRadius: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack spacing={1}>
          <AttachMoneyIcon color="success" fontSize="large" />

          <Typography variant="h5" fontWeight="bold">
            ${totalRevenue.toLocaleString()}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Total Revenue
          </Typography>
        </Stack>

        <Box width={80} height={80} position="relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip />

              <Pie
                data={chartData}
                dataKey="value"
                innerRadius={30}
                outerRadius={40}
                stroke="none"
              >
                {chartData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <Box
            position="absolute"
            top="50%"
            left="50%"
            sx={{
              transform: "translate(-50%, -50%)",
              textAlign: "center",
            }}
          >
            <Typography variant="caption">Profit</Typography>

            <Typography variant="body2" fontWeight="bold">
              {success}%
            </Typography>
          </Box>
        </Box>
      </Stack>
    </Paper>
  );
}
