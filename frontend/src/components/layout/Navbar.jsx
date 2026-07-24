import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  TextField,
  InputAdornment,
  Avatar,
  IconButton,
  Badge,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";

export default function Navbar() {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: "#FFFFFF",
        color: "#111827",
        borderBottom: "1px solid #E5E7EB",
      }}
    >
      <Toolbar>

        <Box sx={{ flexGrow: 1 }}>

          <Typography
            variant="h5"
            fontWeight="bold"
          >
            Dashboard
          </Typography>

          <Typography
            variant="body2"
            color="gray"
          >
            Welcome to AIVOA Complaint Management System
          </Typography>

        </Box>

        <TextField
          size="small"
          placeholder="Search..."
          sx={{
            width: 250,
            mr: 3,
            background: "#F3F4F6",
            borderRadius: 2,
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />

        <IconButton sx={{ mr: 2 }}>
          <Badge badgeContent={3} color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>

        <Avatar
          sx={{
            bgcolor: "#2563EB",
          }}
        >
          S
        </Avatar>

      </Toolbar>
    </AppBar>
  );
}