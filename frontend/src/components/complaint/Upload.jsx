import { useRef, useState } from "react";

import {
  Paper,
  Typography,
  Button,
  Box,
  Chip,
} from "@mui/material";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import DeleteIcon from "@mui/icons-material/Delete";

export default function Upload() {
  const inputRef = useRef(null);

  const [file, setFile] = useState(null);

  const handleFile = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setFile(null);
    inputRef.current.value = "";
  };

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 3,
        p: 3,
        border: "2px dashed #90CAF9",
        borderRadius: 3,
        textAlign: "center",
      }}
    >
      <CloudUploadIcon
        sx={{
          fontSize: 60,
          color: "#1976D2",
        }}
      />

      <Typography
        variant="h6"
        mt={1}
      >
        Upload Complaint Document
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        mb={2}
      >
        PDF, DOCX, PNG, JPG Supported
      </Typography>

      <input
        hidden
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
        onChange={handleFile}
      />

      <Button
        variant="contained"
        startIcon={<CloudUploadIcon />}
        onClick={() => inputRef.current.click()}
      >
        Choose File
      </Button>

      {file && (
        <Box mt={3}>

          <Chip
            color="primary"
            label={file.name}
          />

          <Button
            color="error"
            sx={{ ml: 2 }}
            startIcon={<DeleteIcon />}
            onClick={removeFile}
          >
            Remove
          </Button>

        </Box>
      )}

    </Paper>
  );
}