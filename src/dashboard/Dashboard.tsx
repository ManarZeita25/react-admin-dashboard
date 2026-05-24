import { useRef } from "react";

import { Box, Stack } from "@mui/material";
import Button from "@mui/material/Button";

import DownloadIcon from "@mui/icons-material/Download";

import html2canvas from "html2canvas";
import jsPDF from "jspdf";

import AnalyticsSection from "./AnalyticsSection";
import KpiCards from "./KpiCards";
import RevenueSection from "./section/revenue/RevenueSection";
import PageHeader from "../PageHeader";
export default function Dashboard() {
  const dashboardRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = async () => {
    if (!dashboardRef.current) return;

    const canvas = await html2canvas(dashboardRef.current, {
      scale: 2,
      useCORS: true,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("dashboard-report.pdf");
  };

  return (
    <Box className="h-800px w-full" ref={dashboardRef}>
      {/* HEADER */}
      <PageHeader title="DASHBOARD" subtitle="Welcome to your dashboard" />
      {/* BUTTON */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
        <Button
          variant="contained"
          startIcon={<DownloadIcon />}
          onClick={handleDownloadPDF}
          sx={{
            borderRadius: "12px",
            textTransform: "none",
            px: 3,
            py: 1,
            boxShadow: 2,
            "&:hover": { boxShadow: 6 },
          }}
        >
          Download Report
        </Button>
      </Box>

      {/* SECTIONS WITH SPACING */}
      <Stack spacing={3}>
        <KpiCards />
        <RevenueSection />
        <AnalyticsSection />
      </Stack>
    </Box>
  );
}
