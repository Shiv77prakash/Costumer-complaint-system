import { useEffect, useState } from "react";

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import { getComplaints } from "../../services/api";

export default function ComplaintTable() {

  const [rows, setRows] = useState([]);

  const loadData = async () => {

    const res = await getComplaints();

    setRows(res.data);

  };

  useEffect(() => {

    loadData();

  }, []);

  return (

    <Paper sx={{ p:3, mt:3 }}>

      <Typography
        variant="h6"
        mb={2}
      >
        Complaint History
      </Typography>

      <TableContainer>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell>ID</TableCell>

              <TableCell>Customer</TableCell>

              <TableCell>Product</TableCell>

              <TableCell>Severity</TableCell>

              <TableCell>Category</TableCell>

            </TableRow>

          </TableHead>

          <TableBody>

            {rows.map((row)=>(

              <TableRow key={row.id}>

                <TableCell>{row.complaint_id}</TableCell>

                <TableCell>{row.customer_name}</TableCell>

                <TableCell>{row.product_name}</TableCell>

                <TableCell>{row.severity}</TableCell>

                <TableCell>{row.category}</TableCell>

              </TableRow>

            ))}

          </TableBody>

        </Table>

      </TableContainer>

    </Paper>

  );

}