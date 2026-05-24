import { Typography, Stack, Paper, Box } from "@mui/material";
import TrafficIcon from "@mui/icons-material/Traffic";

import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

import { useEffect, useState } from "react";
import axios from "axios";

type Traffic = {
  id: number;
  visits: number;
  bounce: number;
  month: string;
};

const COLORS = ["#2196f3", "#ff9800"];

export default function TrafficCard() {
  const [traffic, setTraffic] = useState<Traffic[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:3002/traffic")
      .then((res) => setTraffic(res.data));
  }, []);

  const totalVisits = traffic.reduce((sum, t) => sum + t.visits, 0);
  const totalBounce = traffic.reduce((sum, t) => sum + t.bounce, 0);

  const engagement =
    totalVisits === 0
      ? 0
      : Math.round(((totalVisits - totalBounce) / totalVisits) * 100);

  const chartData = [
    { name: "Visits", value: totalVisits },
    { name: "Bounce", value: totalBounce },
  ];

  return (
    <Paper elevation={3} sx={{ minWidth: 333, p: 2, borderRadius: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack spacing={1}>
          <TrafficIcon color="primary" fontSize="large" />

          <Typography variant="h5" fontWeight="bold">
            {totalVisits.toLocaleString()}
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Total Visits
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
            <Typography variant="caption">Engage</Typography>

            <Typography variant="body2" fontWeight="bold">
              {engagement}%
            </Typography>
          </Box>
        </Box>
      </Stack>
    </Paper>
  );
}
