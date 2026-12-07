/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import Blogs from "./Blogs";
import DeleteButton from "./DeleteBlogs";
import config from "../config";
import placeholderImg from "../../src/placeholder.jpg";

const UserBlogs = () => {
  const [user, setUser] = useState();
  const id = localStorage.getItem("userId");
  const navigate = useNavigate();

  const sendRequest = async () => {
    const res = await axios
      .get(`${config.BASE_URL}/api/blogs/user/${id}`)
      .catch((err) => console.log(err));
    if (res && res.data) {
      const data = await res?.data;
      return data;
    }
  };

  useEffect(() => {
    sendRequest().then((data) => setUser(data?.data?.user));
  }, []);

  const handleDelete = (blogId) => {
    axios.delete(`${config.BASE_URL}/api/blogs/${blogId}`).then(() => {
      sendRequest().then((data) => setUser(data.data.user));
    });
  };

  const blogsList = user?.blogs || [];

  return (
    <Box
      sx={{
        minHeight: "90vh",
        py: { xs: 3, md: 6 },
        px: 2,
        backgroundColor: "#f8fafc",
      }}
    >
      <Container maxWidth="lg">
        {/* Page Header */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            mb: 4,
            borderRadius: 4,
            border: "1px solid #e2e8f0",
            backgroundColor: "#ffffff",
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box>
            <Stack direction="row" spacing={1.5} alignItems="center" mb={0.5}>
              <Typography variant="h4" fontWeight={700} color="#1e293b">
                My Blogs
              </Typography>
              <Chip
                label={`${blogsList.length} ${
                  blogsList.length === 1 ? "Post" : "Posts"
                }`}
                size="small"
                sx={{
                  fontWeight: 600,
                  backgroundColor: "#eff6ff",
                  color: "#2563eb",
                }}
              />
            </Stack>
            <Typography variant="body1" color="text.secondary">
              {user?.name
                ? `Welcome back, ${user.name}. Manage and edit your published stories.`
                : "Manage and edit your published stories."}
            </Typography>
          </Box>

          <Button
            variant="contained"
            onClick={() => navigate("/blogs/add")}
            sx={{
              borderRadius: 2.5,
              px: 3,
              py: 1.2,
              textTransform: "none",
              fontWeight: 600,
              boxShadow: "0 4px 14px 0 rgba(25, 118, 210, 0.3)",
            }}
          >
            + Write New Blog
          </Button>
        </Paper>

        {/* Empty State */}
        {user && blogsList.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              p: 6,
              textAlign: "center",
              borderRadius: 4,
              border: "1px dashed #cbd5e1",
              backgroundColor: "#ffffff",
            }}
          >
            <Typography variant="h6" fontWeight={600} color="#334155" gutterBottom>
              No blogs published yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Start sharing your ideas with the community by creating your first
              blog post.
            </Typography>
            <Button
              variant="outlined"
              onClick={() => navigate("/blogs/add")}
              sx={{
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 600,
              }}
            >
              Create Your First Post
            </Button>
          </Paper>
        ) : (
          /* Blog Cards Grid */
          <Grid container spacing={3}>
            {blogsList.map((blog, index) => (
              <Grid item xs={12} md={6} key={blog._id || index}>
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: 4,
                    border: "1px solid #e2e8f0",
                    backgroundColor: "#ffffff",
                    overflow: "hidden",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 12px 24px -8px rgba(0, 0, 0, 0.08)",
                    },
                  }}
                >
                  {/* Blog Cover Image */}
                  <CardMedia
                    component="img"
                    height="220"
                    image={blog.image || placeholderImg}
                    alt={blog.title}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = placeholderImg;
                    }}
                    sx={{ objectFit: "cover", backgroundColor: "#f1f5f9" }}
                  />

                  {/* Existing Blogs Component Content */}
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Blogs
                      id={blog._id}
                      isUser={true}
                      title={blog.title}
                      description={blog.description}
                      imageURL={blog.image}
                      userName={user.name}
                    />
                  </CardContent>

                  <Divider sx={{ borderColor: "#f1f5f9" }} />

                  {/* Footer Actions */}
                  <CardActions
                    sx={{
                      px: 3,
                      py: 1.5,
                      justifyContent: "space-between",
                      backgroundColor: "#fafbfc",
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      Published by {user.name}
                    </Typography>
                    <DeleteButton blogId={blog._id} onDelete={handleDelete} />
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default UserBlogs;