import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";

import type { TeamMember } from "../../types/team";
import { teamColumns } from "../../db/teamData";
import { Box } from "@mui/material";
import PageHeader from "../../PageHeader";
export default function Team() {
  const [rows, setRows] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchTeam = async () => {
      try {
        setLoading(true);

        const res = await fetch("http://localhost:3002/team");
        const data: TeamMember[] = await res.json();

        console.log(data);

        setRows(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);
  return (
    <Box className="h-800px w-full">
      <PageHeader title="TEAM" subtitle="Managing the Team Members" />

      <DataGrid
        loading={loading}
        rows={rows}
        columns={teamColumns}
        disableRowSelectionOnClick
        rowHeight={60}
        sx={{
          // ── Rows ──────────────────────────────────────────
          "& .MuiDataGrid-row": {
            backgroundColor: (theme) => theme.palette.background.paper,
          },
          // ── Cells ─────────────────────────────────────────
          "& .MuiDataGrid-cell": {
            display: "flex",
            alignItems: "center",
          },
          // ── Scrollbar ─────────────────────────────────────
          "& .MuiDataGrid-virtualScroller": {
            overflowX: "hidden",
          },
        }}
      />
    </Box>
  );
}
