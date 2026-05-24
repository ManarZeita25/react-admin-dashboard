import type { GridColDef } from "@mui/x-data-grid";
import type { Contact } from "../types/contacts";
export const contactColumns: GridColDef<Contact>[] = [
  {
    field: "id",
    headerName: "ID",
    width: 150,
    align: "center",
    headerAlign: "center",
  },
  {
    field: "registrationId",
    headerName: "Registration ID",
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
    field: "address",
    headerName: "Address",
    width: 200,
    align: "center",
    headerAlign: "center",
  },
  {
    field: "city",
    headerName: "City",
    width: 150,
    align: "center",
    headerAlign: "center",
  },
  {
    field: "zipCode",
    headerName: "ZIP Code",
    width: 150,
    align: "center",
    headerAlign: "center",
  },
];
