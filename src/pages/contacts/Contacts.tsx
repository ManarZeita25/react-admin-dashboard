import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { GridToolbar } from "@mui/x-data-grid";
import type { Contact } from "../../types/contacts";
import { contactColumns } from "../../db/contactData";
import PageHeader from "../../PageHeader";
export default function Contacts() {
  const [rows, setRows] = useState<Contact[]>([]);

  useEffect(() => {
    fetch("http://localhost:3002/team")
      .then((res) => res.json())
      .then((data) => setRows(data));
  }, []);

  return (
    <div className="h-800px w-full">
      {/* TITLE */}
      <PageHeader title="CONTACTS" subtitle="Managing the Contacts" />
      <DataGrid
        slots={{ toolbar: GridToolbar }}
        showToolbar
        rows={rows}
        columns={contactColumns}
        disableRowSelectionOnClick
        rowHeight={60}
        sx={{
          border: "none",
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
    </div>
  );
}
