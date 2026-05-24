import { Box } from "@mui/material";
import RevenueLineChart from "./RevenueLineChart";
import RecentTransactions from "../../RecentTransactions";
export default function RevenueSection() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: 2,
      }}
    >
      <Box sx={{ flex: 2 }}>
        <RevenueLineChart />
      </Box>

      <Box sx={{ flex: 1 }}>
        <RecentTransactions />
      </Box>
    </Box>
  );
}
