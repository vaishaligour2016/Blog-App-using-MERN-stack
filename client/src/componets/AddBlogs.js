import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import config from "../config";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStyles } from "./utils";
import placeholderImg from "../../src/placeholder.jpg";

const AddBlogs = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    title: "",
    description: "",
    imageURL: "",
  });

  const handleChange = (e) => {
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const sendRequest = async () => {
    const res = await axios
      .post(`${config.BASE_URL}/api/blogs/add`, {
        title: inputs.title,
        desc: inputs.description,
        img: inputs.imageURL.trim() === "" ? placeholderImg : inputs.imageURL,
        user: localStorage.getItem("userId"),
      })
      .catch((err) => console.log(err));
    console.log("efe fnr r jr", res);
    if (res && res.data) {
      const data = await res.data;
      return data;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(inputs);
    sendRequest()
      .then((data) => console.log(data))
      .then(() => navigate("/blogs"));
  };

  return (
    <Box
      sx={{
        minHeight: "90vh",
        py: { xs: 3, md: 6 },
        px: 2,
        backgroundColor: "#f8fafc",
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            border: "1px solid #e2e8f0",
            boxShadow: "0 10px 30px -5px rgba(0, 0, 0, 0.05)",
            backgroundColor: "#ffffff",
          }}
        >
          {/* Header */}
          <Box sx={{ mb: 4, textAlign: "center" }}>
            <Typography
              className={classes.font}
              variant="h4"
              fontWeight={700}
              color="#1e293b"
              gutterBottom
            >
              Create a New Blog Post
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Share your thoughts, tutorials, or stories with the community.
            </Typography>
          </Box>

          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
              {/* Title Field */}
              <TextField
                fullWidth
                required
                label="Blog Title"
                placeholder="e.g., 10 Tips for Writing Cleaner React Code"
                name="title"
                value={inputs.title}
                onChange={handleChange}
                variant="outlined"
                InputProps={{
                  className: classes.font,
                  sx: { borderRadius: 2.5 },
                }}
              />

              {/* Description Field */}
              <TextField
                fullWidth
                required
                multiline
                minRows={6}
                maxRows={14}
                label="Content / Description"
                placeholder="Write your blog content here..."
                name="description"
                value={inputs.description}
                onChange={handleChange}
                variant="outlined"
                helperText={`${inputs.description.length} characters`}
                InputProps={{
                  className: classes.font,
                  sx: { borderRadius: 2.5 },
                }}
              />

              {/* Image URL Field */}
              <TextField
                fullWidth
                label="Cover Image URL (Optional)"
                placeholder="https://example.com/your-image.jpg"
                name="imageURL"
                value={inputs.imageURL}
                onChange={handleChange}
                variant="outlined"
                helperText="Leave blank to use the default cover image"
                InputProps={{
                  className: classes.font,
                  sx: { borderRadius: 2.5 },
                }}
              />

              {/* Live Cover Image Preview */}
              <Box>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  fontWeight={600}
                  sx={{ display: "block", mb: 1, textTransform: "uppercase" }}
                >
                  Cover Preview
                </Typography>
                <Box
                  sx={{
                    width: "100%",
                    height: 220,
                    borderRadius: 3,
                    overflow: "hidden",
                    border: "1px dashed #cbd5e1",
                    backgroundColor: "#f1f5f9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Box
                    component="img"
                    src={
                      inputs.imageURL.trim() === ""
                        ? placeholderImg
                        : inputs.imageURL
                    }
                    alt="Blog cover preview"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = placeholderImg;
                    }}
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>
              </Box>

              {/* Action Buttons */}
              <Stack
                direction={{ xs: "column-reverse", sm: "row" }}
                spacing={2}
                justifyContent="flex-end"
                sx={{ pt: 2 }}
              >
                <Button
                  variant="outlined"
                  color="inherit"
                  onClick={() => navigate("/blogs")}
                  sx={{
                    borderRadius: 2.5,
                    px: 3,
                    py: 1.2,
                    textTransform: "none",
                    fontWeight: 600,
                    borderColor: "#cbd5e1",
                    color: "#475569",
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  type="submit"
                  size="large"
                  sx={{
                    borderRadius: 2.5,
                    px: 4,
                    py: 1.2,
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "1rem",
                    boxShadow: "0 4px 14px 0 rgba(25, 118, 210, 0.35)",
                  }}
                >
                  Publish Blog
                </Button>
              </Stack>
            </Stack>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default AddBlogs;