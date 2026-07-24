import { NavLink } from "react-router-dom";

import {
  Drawer,
  Toolbar,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Divider,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";

const drawerWidth = 250;

const menuItems = [
  {
    text: "Dashboard",
    path: "/dashboard",
    icon: <DashboardIcon />,
  },
  {
    text: "Complaints",
    path: "/complaint",
    icon: <ReportProblemIcon />,
  },
  {
    text: "AI Analysis",
    path: "/analysis",
    icon: <SmartToyIcon />,
  },
  {
    text: "Reports",
    path: "/reports",
    icon: <AssessmentIcon />,
  },
  {
    text: "Settings",
    path: "/settings",
    icon: <SettingsIcon />,
  },
];

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          background: "#111827",
          color: "#fff",
          borderRight: "none",
        },
      }}
    >
      <Toolbar>
        <Box>
          <Typography
            variant="h5"
            fontWeight="bold"
            color="#3B82F6"
          >
            AIVOA
          </Typography>

          <Typography
            variant="body2"
            color="#9CA3AF"
          >
            Complaint System
          </Typography>
        </Box>
      </Toolbar>

      <Divider sx={{ bgcolor: "#374151" }} />

      <List sx={{ mt: 2 }}>
        {menuItems.map((item) => (
          <ListItem
            key={item.text}
            disablePadding
          >
            <ListItemButton
              component={NavLink}
              to={item.path}
              sx={{
                mx: 1,
                mb: 1,
                borderRadius: 2,

                "&.active": {
                  backgroundColor: "#2563EB",
                },

                "&:hover": {
                  backgroundColor: "#1E3A8A",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: "#fff",
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Box sx={{ flexGrow: 1 }} />

      <Divider sx={{ bgcolor: "#374151" }} />

      <List>
        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon
              sx={{
                color: "#fff",
              }}
            >
              <LogoutIcon />
            </ListItemIcon>

            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
}