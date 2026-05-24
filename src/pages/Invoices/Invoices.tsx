import { useEffect, useMemo, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import TextField from "@mui/material/TextField";
import type { Invoice } from "../../types/invoice";
import { columns } from "../../db/inovicesData";
import Card from "../../components/ui/Card";
import PageHeader from "../../PageHeader";
export default function Invoices() {
  const [rows, setRows] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const res = await fetch("http://localhost:3002/invoices");
      const data = await res.json();
      setRows(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  // Filter optimized
  const filteredRows = useMemo(() => {
    return rows.filter((row) =>
      row.customer.toLowerCase().includes(search.toLowerCase()),
    );
  }, [rows, search]);

  // Columns

  return (
    <div className="h-800px w-full">
      {/* TITLE */}

      <PageHeader
        title="Invoices Dashboard"
        subtitle="Manage all invoices in one place"
      />
      {/*  CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card title="Total" value={rows.length} />

        <Card
          title="Paid"
          value={rows.filter((r) => r.status === "paid").length}
        />

        <Card
          title="Pending"
          value={rows.filter((r) => r.status === "pending").length}
        />

        <Card
          title="Overdue"
          value={rows.filter((r) => r.status === "overdue").length}
        />
      </div>

      {/* SEARCH */}
      <div>
        <TextField
          placeholder="Search customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          sx={(theme) => ({
            width: 250,
            mt: 2,
            mb: 2,
            backgroundColor: theme.palette.background.paper,
            borderRadius: 2,

            "& .MuiOutlinedInput-root": {
              color: theme.palette.text.primary,

              "& fieldset": {
                borderColor: theme.palette.divider,
              },

              "&:hover fieldset": {
                borderColor: theme.palette.primary.main,
              },

              "&.Mui-focused fieldset": {
                borderColor: theme.palette.primary.main,
              },
            },
          })}
        />
      </div>

      {/* TABLE */}
      <div className="h-600px  rounded-lg shadow">
        <DataGrid
          loading={loading}
          rows={filteredRows}
          columns={columns}
          getRowId={(row) => row.id}
          disableRowSelectionOnClick
          rowHeight={60}
          sx={{
            border: "none",
            // ── Rows ──────────────────────────────────────────
            "& .MuiDataGrid-row": {
              backgroundColor: (theme) => theme.palette.background.paper,
              transition: "  0.5s",
              borderRadius: "10px",
            },
            // ── Cells ─────────────────────────────────────────
            "& .MuiDataGrid-cell": {
              borderBottom: "none",
            },
            // ── Scrollbar ─────────────────────────────────────
            "& .MuiDataGrid-virtualScroller": {
              overflowX: "hidden",
            },
          }}
        />
      </div>
    </div>
  );
}
