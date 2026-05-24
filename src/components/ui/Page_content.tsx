import Box from "@mui/material/Box";
import { Outlet } from "react-router-dom";

export const Page_content = () => {
  return (
    <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
      <Outlet />
    </Box>
  );
};
