import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Checkbox,
  FormControlLabel,
} from "@mui/material";

import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = () => {
    // Backend connect hone ke baad authentication yaha hoga
    navigate("/dashboard");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#2563eb,#1e40af,#0f172a)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={10}
        sx={{
          width: 420,
          borderRadius: 4,
          p: 5,
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          align="center"
          color="primary"
          mb={1}
        >
          AIVOA
        </Typography>

        <Typography
          align="center"
          color="text.secondary"
          mb={4}
        >
          Customer Complaint Management
        </Typography>

        <TextField
          fullWidth
          label="Email Address"
          name="email"
          value={form.email}
          onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth
          margin="normal"
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          value={form.password}
          onChange={handleChange}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <VisibilityOff />
                  ) : (
                    <Visibility />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <FormControlLabel
          control={<Checkbox />}
          label="Remember Me"
          sx={{ mt: 1 }}
        />

        <Button
          fullWidth
          variant="contained"
          size="large"
          sx={{
            mt: 3,
            py: 1.4,
            borderRadius: 2,
          }}
          onClick={handleLogin}
        >
          Login
        </Button>

        <Typography
          align="center"
          mt={4}
          color="text.secondary"
          fontSize={14}
        >
          © 2026 AIVOA. All Rights Reserved.
        </Typography>
      </Paper>
    </Box>
  );
}