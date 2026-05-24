import { Stack } from "@mui/material";

import EmailRingChart from "./section/kpi/EmailRingChart";
import SalesCard from "./section/kpi/SalesCard";
import TrafficCard from "./section/kpi/TrafficCard";

export default function KpiCards() {
  return (
    <Stack direction="row" spacing={10} flexWrap="wrap" useFlexGap>
      <EmailRingChart />
      <TrafficCard />
      <SalesCard />
    </Stack>
  );
}
