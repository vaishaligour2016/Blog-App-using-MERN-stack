import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  Container,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import Blog from "./Blog";
import config from "../config";

const Blogs = () => {
  const [blogs, setBlogs] = useState();
  const navigate = useNavigate();

  const sendRequest = async () => {
    const res = await axios
      .get(`${config.BASE_URL}/api/blogs`)
      .catch((err) => console.log(err));
    if (res && res.data) {
      const data = await res.data;
      return data;
    }
    return [];
  };

  useEffect(() => {
    sendRequest().then((data) => {
      if (data && data.data && data.data.blogs) {
        setBlogs(data.data.blogs);
      }
    });
  }, []);

  console.log("eererefe", blogs);

  const blogsList = blogs || [];

  return (
    <Box
      sx={{
        // minHeight: "90vh",
        py: { xs: 3, md: 6 },
        px: 2,
        backgroundColor: "#f8fafc",
      }}
    >
      <Container>
        {/* Feed Header */}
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
                Explore Blogs
              </Typography>
              {blogs && (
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
              )}
            </Stack>
            <Typography variant="body1" color="text.secondary">
              Discover stories, guides, and ideas shared by the community.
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
            + Write Blog
          </Button>
        </Paper>

        {/* Loading / Empty / Feed Grid */}
        {!blogs ? (
          <Paper
            elevation={0}
            sx={{
              p: 5,
              textAlign: "center",
              borderRadius: 4,
              border: "1px solid #e2e8f0",
              backgroundColor: "#ffffff",
            }}
          >
            <Typography variant="body1" color="text.secondary">
              Loading blog posts...
            </Typography>
          </Paper>
        ) : blogsList.length === 0 ? (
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
              No blogs available yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Be the first to publish a blog post to the feed.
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
              Create a Post
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {blogsList.map((blog, index) => (
              <Grid item xs={12} sm={6} md={4} key={blog._id || index}>
                <Blog
                  id={blog._id}
                  isUser={localStorage.getItem("userId") === blog.user?._id}
                  title={blog.title}
                  desc={blog.desc}
                  img={blog.img}
                  user={blog.user?.name}
                  date={new Date(blog.date).toLocaleDateString()}
                />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default Blogs;