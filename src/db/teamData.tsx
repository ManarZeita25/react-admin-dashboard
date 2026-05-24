import type { TeamMember } from "../types/team";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import SecurityIcon from "@mui/icons-material/Security";
import PersonIcon from "@mui/icons-material/Person";
import type { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
export const teamColumns: GridColDef<TeamMember>[] = [
  {
    field: "id",
    headerName: "ID",
    width: 150,
    align: "center",
    headerAlign: "center",
  },
  {
    field: "firstName",
    headerName: "First Name",
    width: 150,
    align: "center",
    headerAlign: "center",
  },
  {
    field: "lastName",
    headerName: "Last Name",
    width: 150,
    align: "center",
    headerAlign: "center",
  },
  {
    field: "email",
    headerName: "Email",
    width: 200,
    align: "center",
    headerAlign: "center",
  },
  {
    field: "age",
    headerName: "Age",
    width: 150,
    align: "center",
    headerAlign: "center",
  },
  {
    field: "phone",
    headerName: "Phone",
    width: 150,
    align: "center",
    headerAlign: "center",
  },
  {
    field: "role",
    headerName: "Role",
    width: 160,
    align: "center",
    headerAlign: "center",

    renderCell: (
      params: GridRenderCellParams<TeamMember, TeamMember["role"]>,
    ) => {
      const value = params.value;

      if (!value) return null;

      const config = {
        admin: {
          icon: <AdminPanelSettingsIcon fontSize="medium" />,
          className: "bg-green-700",
        },
        manager: {
          icon: <SecurityIcon fontSize="medium" />,
          className: "bg-orange-500",
        },
        user: {
          icon: <PersonIcon fontSize="medium" />,
          className: "bg-blue-500",
        },
      };

      return (
        <span
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg text-white font-bold text-sm ${config[value].className}`}
        >
          {config[value].icon}
          {value}
        </span>
      );
    },
  },
];
