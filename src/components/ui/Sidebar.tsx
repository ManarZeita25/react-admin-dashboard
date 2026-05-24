import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import {
  styled,
  useTheme,
  type Theme,
  type CSSObject,
} from "@mui/material/styles";

import { Link, useLocation } from "react-router-dom";

// Icons
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PieChartOutlinedIcon from "@mui/icons-material/PieChartOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import MapOutlinedIcon from "@mui/icons-material/MapOutlined";

import type { SvgIconComponent } from "@mui/icons-material";
// const drawerWidth = 240;
// NAV TYPE
type NavItem = {
  label: string;
  icon: SvgIconComponent;
  path: string;
};

// DATA
const mainNavItems: NavItem[] = [
  { label: "Dashboard", icon: HomeOutlinedIcon, path: "/" },
  { label: "Team", icon: PeopleAltOutlinedIcon, path: "/team" },
  { label: "Contacts", icon: ContactsOutlinedIcon, path: "/contacts" },
  { label: "Invoices", icon: ReceiptOutlinedIcon, path: "/invoices" },
];

const secondaryNavItems: NavItem[] = [
  { label: "Profile", icon: PersonOutlinedIcon, path: "/profile" },
  { label: "Calendar", icon: CalendarTodayOutlinedIcon, path: "/calendar" },
  { label: "FAQ", icon: HelpOutlineOutlinedIcon, path: "/faq" },
];

const chartNavItems: NavItem[] = [
  { label: "Bar", icon: BarChartOutlinedIcon, path: "/bar" },
  { label: "Pie", icon: PieChartOutlinedIcon, path: "/pie" },
  { label: "Line", icon: TimelineOutlinedIcon, path: "/line" },
  { label: "Map", icon: MapOutlinedIcon, path: "/map" },
];

// MIXINS
const openedMixin = (theme: Theme): CSSObject => ({
  width: 240,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  width: `calc(${theme.spacing(7)} + 1px)`,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

// DRAWER
const StyledDrawer = styled(Drawer, {
  shouldForwardProp: (prop) => prop !== "open",
})<{ open: boolean }>(({ theme, open }) => ({
  width: open ? 240 : `calc(${theme.spacing(8)} + 1px)`,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  transition: theme.transitions.create("width", {
    // ✅ transition على الـ Drawer نفسه
    easing: theme.transitions.easing.sharp,
    duration: open
      ? theme.transitions.duration.enteringScreen
      : theme.transitions.duration.leavingScreen,
  }),

  "& .MuiDrawer-paper": {
    position: "relative", // ✅ ده اللي بيخليه في الـ flex flow
    ...(open ? openedMixin(theme) : closedMixin(theme)),
    boxSizing: "border-box",
  },
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

// COMPONENT
type Props = {
  open: boolean;
  handleDrawerClose: () => void;
};

export default function Sidebar({ open, handleDrawerClose }: Props) {
  const theme = useTheme();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const renderList = (items: NavItem[]) =>
    items.map(({ label, icon: Icon, path }) => (
      <ListItem key={path} disablePadding sx={{ display: "block" }}>
        <ListItemButton
          component={Link}
          to={path}
          sx={{
            minHeight: 48,
            px: 2.5,
            justifyContent: open ? "initial" : "center",
            backgroundColor: isActive(path) ? "action.selected" : "transparent",
            "&:hover": {
              backgroundColor: "action.hover",
            },
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 0,
              mr: open ? 3 : "auto",
              justifyContent: "center",
              color: isActive(path) ? "primary.main" : "inherit",
            }}
          >
            <Icon />
          </ListItemIcon>

          <ListItemText
            primary={label}
            sx={{
              opacity: open ? 1 : 0,
              "& .MuiTypography-root": {
                fontWeight: isActive(path) ? "bold" : "normal",
                color: isActive(path) ? "primary.main" : "inherit",
              },
            }}
          />
        </ListItemButton>
      </ListItem>
    ));

  return (
    <StyledDrawer variant="permanent" open={open}>
      <DrawerHeader>
        <IconButton onClick={handleDrawerClose}>
          {theme.direction === "rtl" ? (
            <ChevronRightIcon />
          ) : (
            <ChevronLeftIcon />
          )}
        </IconButton>
      </DrawerHeader>

      <Avatar
        sx={{
          width: open ? 80 : 40,
          height: open ? 80 : 40,
          mx: "auto",
          my: 2,
        }}
      />

      <Typography
        align="center"
        sx={{ opacity: open ? 1 : 0, fontWeight: "bold" }}
      >
        Admin Panel
      </Typography>

      <Divider />

      <List>{renderList(mainNavItems)}</List>
      <Divider />
      <List>{renderList(secondaryNavItems)}</List>
      <Divider />
      <List>{renderList(chartNavItems)}</List>
    </StyledDrawer>
  );
}
