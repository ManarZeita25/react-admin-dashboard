// Layout.tsx
import * as React from "react";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Page_content } from "./Page_content";

export default function Layout() {
  const [open, setOpen] = React.useState(false);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "background.default",
        color: "text.primary",
      }}
    >
      <CssBaseline />
      <Sidebar open={open} handleDrawerClose={() => setOpen(false)} />
      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0, // ✅ مهم جداً
        }}
      >
        <Navbar open={open} handleDrawerOpen={() => setOpen(true)} />
        <Page_content />
      </Box>
    </Box>
  );
}
