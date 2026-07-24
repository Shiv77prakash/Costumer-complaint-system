import { Paper, Typography } from "@mui/material";
import { useSelector } from "react-redux";

export default function AIChat() {

  const ai = useSelector(state => state.ai);

  return (

    <Paper
      elevation={0}
      sx={{
        p:3,
        borderRadius:3,
      }}
    >

      <Typography
        variant="h5"
        fontWeight="bold"
        mb={3}
      >
        AI Copilot
      </Typography>

      <Typography fontWeight="bold">
        Summary
      </Typography>

      <Typography mb={2}>
        {ai.summary || "-"}
      </Typography>

      <Typography fontWeight="bold">
        Risk
      </Typography>

      <Typography mb={2}>
        {ai.risk || "-"}
      </Typography>

      <Typography fontWeight="bold">
        Root Cause
      </Typography>

      <Typography mb={2}>
        {ai.rootCause || "-"}
      </Typography>

      <Typography fontWeight="bold">
        CAPA
      </Typography>

      <Typography>
        {ai.capa || "-"}
      </Typography>

    </Paper>

  );

}