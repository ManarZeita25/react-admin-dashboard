import { useEffect, useRef, useState } from "react";
import axios from "axios";

import { useTheme } from "@mui/material/styles";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";

import { Paper, Typography, Box, Stack, IconButton } from "@mui/material";

import html2canvas from "html2canvas";

type Revenue = {
  month: string;
  norway: number;
  us: number;
  france: number;
  japan: number;
};

export default function RevenueLineChart() {
  const [revenue, setRevenue] = useState<Revenue[]>([]);

  const theme = useTheme();

  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    axios
      .get("http://localhost:3002/revenue")
      .then((res) => setRevenue(res.data));
  }, []);

  const totalRevenue = revenue.reduce(
    (sum, item) => sum + item.norway + item.us + item.france + item.japan,
    0,
  );

  // download image
  const handleDownload = async () => {
    if (!chartRef.current) return;

    const canvas = await html2canvas(chartRef.current);

    const image = canvas.toDataURL("image/png");

    const link = document.createElement("a");

    link.href = image;

    link.download = "revenue-chart.png";

    link.click();
  };

  return (
    <Paper
      elevation={1}
      sx={{
        p: 2,
        borderRadius: 3,
        height: 400,
        backgroundColor: theme.palette.background.paper,
      }}
    >
      {/* HEADER */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Box>
          <Typography
            variant="h6"
            fontWeight="bold"
            color={theme.palette.text.primary}
          >
            Revenue Generated
          </Typography>

          <Typography
            variant="h5"
            fontWeight="bold"
            color={theme.palette.text.primary}
          >
            ${totalRevenue.toLocaleString()}
          </Typography>
        </Box>

        <IconButton
          onClick={handleDownload}
          sx={{
            backgroundColor: theme.palette.action.hover,

            "&:hover": {
              backgroundColor: theme.palette.primary.main,
              color: "#fff",
            },
          }}
        >
          <DownloadOutlinedIcon />
        </IconButton>
      </Stack>

      {/* CHART */}
      <Box ref={chartRef} width="100%" height={300}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={revenue}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke={theme.palette.divider}
            />

            <XAxis
              dataKey="month"
              tick={{ fill: theme.palette.text.secondary }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fill: theme.palette.text.secondary }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Legend />

            <Line
              type="monotone"
              dataKey="norway"
              stroke={theme.palette.warning.main}
              strokeWidth={2}
              dot={false}
              animationDuration={1200}
            />

            <Line
              type="monotone"
              dataKey="us"
              stroke={theme.palette.info.main}
              strokeWidth={2}
              dot={false}
              animationDuration={1200}
            />

            <Line
              type="monotone"
              dataKey="france"
              stroke={theme.palette.error.main}
              strokeWidth={2}
              dot={false}
              animationDuration={1200}
            />

            <Line
              type="monotone"
              dataKey="japan"
              stroke={theme.palette.success.main}
              strokeWidth={2}
              dot={false}
              animationDuration={1200}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
}
