import { Box, Grid, Paper } from "@mui/material";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import ComplaintForm from "../components/complaint/ComplaintForm";
import AIChat from "../components/ai/AIChat";

export default function Dashboard() {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "#F5F7FB",
      }}
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Navbar */}
        <Navbar />

        {/* Dashboard Content */}
        <Box
          sx={{
            flexGrow: 1,
            p: 3,
            overflow: "auto",
          }}
        >
          <Grid container spacing={3}>
            {/* Complaint Form */}
            <Grid size={{ xs: 12, lg: 8 }}>
              <Paper
                elevation={2}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  height: "100%",
                }}
              >
                <ComplaintForm />
              </Paper>
            </Grid>
            

            {/* AI Copilot */}
            <Grid size={{ xs: 12, lg: 4 }}>
              <Paper
                elevation={2}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  height: "100%",
                  position: "sticky",
                  top: 20,
                }}
              >
                <AIChat />
              </Paper>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}