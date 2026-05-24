import { Typography, Stack, Paper, Box } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";

import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

import { useEffect, useState } from "react";
import axios from "axios";
type Email = {
  id: number;
  sent: number;
  failed: number;
  month: string;
};

const COLORS = ["#4caf50", "#f44336"]; // green / red

export default function EmailRingChart() {
  const [emails, setEmails] = useState<Email[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:3002/emails")
      .then((res) => setEmails(res.data));
  }, []);

  const totalSent = emails.reduce((sum, e) => sum + e.sent, 0);
  const totalFailed = emails.reduce((sum, e) => sum + e.failed, 0);
  const total = totalSent + totalFailed;
  const successRate = total === 0 ? 0 : Math.round((totalSent / total) * 100);
  const chartData = [
    { name: "Sent", value: totalSent },
    { name: "Failed", value: totalFailed },
  ];

  return (
    <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
      <Paper
        elevation={3}
        sx={{
          minWidth: 333,
          p: 2,
          borderRadius: 3,
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          {/* LEFT */}
          <Stack spacing={1}>
            <EmailIcon color="primary" fontSize="large" />

            <Typography variant="h6">{totalSent}</Typography>

            <Typography variant="body2" color="text.secondary">
              Emails Sent
            </Typography>
          </Stack>

          {/* RIGHT SIDE */}
          <Stack direction="row" spacing={2} alignItems="center">
            {/* Ring Chart (Sent vs Failed) */}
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

              {/* center text */}
              <Box
                position="absolute"
                top="50%"
                left="50%"
                sx={{
                  transform: "translate(-50%, -50%)",
                  textAlign: "center",
                }}
              >
                <Typography variant="caption" color="text.secondary">
                  Success
                </Typography>

                <Typography variant="body2" fontWeight="bold">
                  {successRate}%
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Stack>
      </Paper>
    </Stack>
  );
}
