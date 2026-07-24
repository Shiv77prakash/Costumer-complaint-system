import { useState } from "react";
import {
  Paper,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Button,
  Divider,
} from "@mui/material";

import Swal from "sweetalert2";

import Upload from "./Upload";

import {
  createComplaint,
  analyzeComplaint,
  fillComplaintForm,
} from "../../services/api";

import { useDispatch } from "react-redux";
import { setAIResult } from "../../redux/slices/aiSlice";

const severity = [
  "Low",
  "Medium",
  "High",
  "Critical",
];

const category = [
  "Product Quality",
  "Packaging",
  "Label Issue",
  "Adverse Event",
  "Others",
];

const initialForm = {
  complaint_id: "",
  customer_name: "",
  email: "",
  phone: "",
  product_name: "",
  batch_number: "",
  manufacturing_date: "",
  expiry_date: "",
  severity: "",
  category: "",
  description: "",
  file_path: "",
};

export default function ComplaintForm() {

  const dispatch = useDispatch();

  const [formData, setFormData] = useState(initialForm);

  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit Complaint
  const handleSubmit = async () => {
    try {
      setLoading(true);

      await createComplaint(formData);

      Swal.fire({
        icon: "success",
        title: "Success",
        text: "Complaint Submitted Successfully",
      });

      setFormData(initialForm);

    } catch (error) {

  console.log(error.response?.data);

  let message = "Something went wrong";

  if (error.response?.data?.detail) {

    if (Array.isArray(error.response.data.detail)) {

      message = error.response.data.detail
        .map(
          (err) =>
            `${err.loc.join(" → ")} : ${err.msg}`
        )
        .join("\n");

    } else {

      message = error.response.data.detail;

    }

  }

  Swal.fire({
    icon: "error",
    title: "Validation Error",
    text: message,
  });

  }
}

  // AI Analyze - Also fills form silently
  const handleAnalyze = async () => {
    try {
      setAiLoading(true);
      
      // Get AI analysis
      const analysisResponse = await analyzeComplaint(
        formData.description
      );

      // Get form data from AI (silently, no toast)
      try {
        const fillResponse = await fillComplaintForm(
          formData.description || ""
        );
        const fillData = fillResponse.data;
        setFormData((current) => ({
          ...current,
          ...fillData,
        }));
      } catch (err) {
        // Silent fail - at least show the analysis
        console.log("Form fill failed but analysis succeeded");
      }

      // Update Redux with analysis results
      dispatch(
        setAIResult(analysisResponse.data)
      );

      Swal.fire({
        icon: "success",
        title: "AI Analysis Completed",
        text: "Result is available in AI Copilot panel. Form has been filled.",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "AI Error",
        text:
          error.response?.data?.detail ||
          "Unable to analyze complaint",
      });
    } finally {
      setAiLoading(false);
    }
  };

  const handleFillForm = async () => {
    try {
      setAiLoading(true);
      const response = await fillComplaintForm(
        formData.description || ""
      );

      const fillData = response.data;

      setFormData((current) => ({
        ...current,
        ...fillData,
      }));

      Swal.fire({
        icon: "success",
        title: "AI Form Fill Completed",
        text: "Complaint form fields have been populated.",
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "AI Error",
        text:
          error.response?.data?.detail ||
          "Unable to fill complaint form",
      });
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
      }}
    >
      <Typography
        variant="h5"
        fontWeight="bold"
        mb={3}
      >
        Customer Complaint Form
      </Typography>

      <Grid container spacing={2}>

        <Grid size={{ xs:12, md:6 }}>
          <TextField
            fullWidth
            label="Complaint ID"
            name="complaint_id"
            value={formData.complaint_id}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={{ xs:12, md:6 }}>
          <TextField
            fullWidth
            label="Customer Name"
            name="customer_name"
            value={formData.customer_name}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={{ xs:12, md:6 }}>
          <TextField
            fullWidth
            label="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={{ xs:12, md:6 }}>
          <TextField
            fullWidth
            label="Phone Number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </Grid>

        <Grid size={{ xs:12, md:6 }}>
         <TextField
          fullWidth
          label="Product Name"
          name="product_name"
          value={formData.product_name}
          onChange={handleChange}
        />
        </Grid>

        <Grid size={{ xs:12, md:6 }}>
          <TextField
          fullWidth
          label="Batch Number"
          name="batch_number"
          value={formData.batch_number}
          onChange={handleChange}
        />
        </Grid>

        <Grid size={{ xs:12, md:6 }}>
          <TextField
          fullWidth
          type="date"
          label="Manufacturing Date"
          name="manufacturing_date"
          value={formData.manufacturing_date}
          onChange={handleChange}
          InputLabelProps={{
          shrink: true,
          }}
        />
        </Grid>

        <Grid size={{ xs:12, md:6 }}>
         <TextField
          fullWidth
          type="date"
          label="Expiry Date"
          name="expiry_date"
          value={formData.expiry_date}
          onChange={handleChange}
          InputLabelProps={{
          shrink: true,
        }}
        />
        </Grid>

        <Grid size={{ xs:12, md:6 }}>
          <TextField
            select
            fullWidth
            label="Severity"
             name="severity"
             value={formData.severity}
             onChange={handleChange}
          >
            {severity.map((item) => (
              <MenuItem
                key={item}
                value={item}
              >
                {item}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid size={{ xs:12, md:6 }}>
          <TextField
            select
            fullWidth
            label="Complaint Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {category.map((item) => (
              <MenuItem
                key={item}
                value={item}
              >
                {item}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid size={12}>
          <TextField
            fullWidth
            multiline
            rows={5}
            label="Complaint Description"
             name="description"
             value={formData.description}
             onChange={handleChange}
          />
        </Grid>

      </Grid>
      <Upload />

      <Divider sx={{ my:3 }} />
      <Button
        variant="contained"
        fullWidth
        color="primary"
        sx={{ mb: 2 }}
        onClick={handleAnalyze}
        disabled={aiLoading || !formData.description}
      >
        {aiLoading ? "Analyzing..." : "Analyze with AI"}
      </Button>
      <Button
        variant="outlined"
        fullWidth
        sx={{ mb: 2 }}
        onClick={handleFillForm}
        disabled={aiLoading}
      >
        {aiLoading ? "Filling form..." : "Fill Form with AI"}
      </Button>
      <Button
        variant="contained"
        size="large"
        fullWidth
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Submitting..." : "Submit Complaint"}
      </Button>

    </Paper>
  );
}