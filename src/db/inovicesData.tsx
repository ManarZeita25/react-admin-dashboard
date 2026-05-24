import type { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import type { Invoice } from "../types/invoice";
export const columns: GridColDef<Invoice>[] = [
  { field: "id", headerName: "ID", width: 90 },

  {
    field: "customer",
    headerName: "Customer",
    flex: 1,
  },

  {
    field: "date",
    headerName: "Date",
    width: 150,
  },

  {
    field: "amount",
    headerName: "Amount",
    width: 120,
    renderCell: (params: GridRenderCellParams<Invoice, number>) => (
      <span className="font-semibold text-green-600">${params.value}</span>
    ),
  },

  {
    field: "status",
    headerName: "Status",
    width: 140,
    renderCell: (params: GridRenderCellParams<Invoice, Invoice["status"]>) => {
      const map = {
        paid: "bg-green-500",
        pending: "bg-yellow-500",
        overdue: "bg-red-500",
      };

      return (
        <span
          className={`px-3 py-1 rounded-full  text-sm ${
            map[params.value as keyof typeof map]
          }`}
        >
          {params.value}
        </span>
      );
    },
  },
];
