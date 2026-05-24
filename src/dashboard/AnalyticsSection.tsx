import { Box, Paper } from "@mui/material";
import GeoChart from "../pages/GeoChart/GeoChart";
import TopSalariesChart from "../pages/BarChart/TopSalariesChart";
import RolePieChart from "../pages/pie chart/RolePieChart";

export default function AnalyticsSection() {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        flexWrap: "wrap",
      }}
    >
      <Paper sx={{ flex: 1, minWidth: 300, p: 2 }}>
        <RolePieChart />
      </Paper>

      <Paper sx={{ flex: 1, minWidth: 300, p: 2 }}>
        <TopSalariesChart />
      </Paper>

      <Paper sx={{ flex: 1, minWidth: 300, p: 2 }}>
        <GeoChart />
      </Paper>
    </Box>
  );
}
