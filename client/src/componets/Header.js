import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Tooltip,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import ArticleRoundedIcon from "@mui/icons-material/ArticleRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import AutoStoriesRoundedIcon from "@mui/icons-material/AutoStoriesRounded";
import { authActions, setDarkmode } from "../store";

const NAV_ITEMS = [
  { label: "All Blogs", path: "/blogs", icon: <ArticleRoundedIcon fontSize="small" /> },
  { label: "My Blogs", path: "/myBlogs", icon: <PersonRoundedIcon fontSize="small" /> },
  { label: "Add Blog", path: "/blogs/add", icon: <AddCircleOutlineRoundedIcon fontSize="small" /> },
];

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down("md"));

  const isDark = useSelector((state) => state.theme.isDarkmode);
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("isDarkMode");
    if (savedTheme !== null) {
      dispatch(setDarkmode(JSON.parse(savedTheme)));
    }
  }, [dispatch]);

  const toggleDarkMode = () => {
    const next = !isDark;
    localStorage.setItem("isDarkMode", JSON.stringify(next));
    dispatch(setDarkmode(next));
  };

  const goToAuth = (isSignupButtonPressed) => {
    setDrawerOpen(false);
    navigate("/login", { state: { isSignupButtonPressed } });
  };

  const handleLogout = () => {
    setDrawerOpen(false);
    dispatch(authActions.logout());
    navigate("/login");
  };

  const isActive = (path) =>
    path === "/blogs" ? pathname === "/blogs" : pathname.startsWith(path);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          top: 0,
          zIndex: 1100,
          backdropFilter: "blur(12px)",
          backgroundColor: isDark
            ? "rgba(18, 18, 24, 0.8)"
            : "rgba(255, 255, 255, 0.85)",
          color: isDark ? "#f8fafc" : "#0f172a",
          borderBottom: `1px solid ${
            isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)"
          }`,
        }}
      >
        <Toolbar sx={{ width: "100%", mx: "auto", px: { xs: 2}, minHeight: 68 }}>
          {/* Brand Logo */}
          <Box
            component={Link}
            to={isLoggedIn ? "/blogs" : "/"}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <Box
              sx={{
                display: "grid",
                placeItems: "center",
                width: 36,
                height: 36,
                borderRadius: 2.5,
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                color: "#fff",
              }}
            >
              <AutoStoriesRoundedIcon fontSize="small" />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: "-0.02em" }}>
              BlogsApp
            </Typography>
          </Box>

          {/* Desktop Center Pill Navigation */}
          {isLoggedIn && !isMobile && (
            <Box
              sx={{
                mx: "auto",
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                p: 0.5,
                borderRadius: 99,
                backgroundColor: isDark ? "rgba(255,255,255,0.05)" : "rgba(15,23,42,0.04)",
              }}
            >
              {NAV_ITEMS.map(({ label, path, icon }) => {
                const active = isActive(path);
                return (
                  <Button
                    key={path}
                    component={Link}
                    to={path}
                    startIcon={icon}
                    sx={{
                      px: 2,
                      py: 0.75,
                      borderRadius: 99,
                      textTransform: "none",
                      fontWeight: active ? 700 : 500,
                      fontSize: "0.875rem",
                      color: active
                        ? "#fff"
                        : isDark
                        ? "rgba(255,255,255,0.75)"
                        : "rgba(15,23,42,0.75)",
                      background: active
                        ? "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)"
                        : "transparent",
                      "&:hover": {
                        backgroundColor: active
                          ? undefined
                          : isDark
                          ? "rgba(255,255,255,0.08)"
                          : "rgba(15,23,42,0.06)",
                      },
                    }}
                  >
                    {label}
                  </Button>
                );
              })}
            </Box>
          )}

          {/* Right Actions */}
          <Box sx={{ ml: "auto", display: "flex", alignItems: "center", gap: 1 }}>
            <Tooltip title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
              <IconButton
                onClick={toggleDarkMode}
                aria-label="Toggle theme"
                sx={{
                  border: `1px solid ${
                    isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.12)"
                  }`,
                  color: "inherit",
                }}
              >
                {isDark ? <LightModeRoundedIcon fontSize="small" /> : <DarkModeRoundedIcon fontSize="small" />}
              </IconButton>
            </Tooltip>

            {!isMobile && (
              <>
                {!isLoggedIn ? (
                  <>
                    <Button
                      onClick={() => goToAuth(false)}
                      sx={{
                        textTransform: "none",
                        fontWeight: 600,
                        borderRadius: 99,
                        px: 2,
                        color: "inherit",
                      }}
                    >
                      Login
                    </Button>
                    <Button
                      onClick={() => goToAuth(true)}
                      variant="contained"
                      disableElevation
                      sx={{
                        textTransform: "none",
                        fontWeight: 600,
                        borderRadius: 99,
                        px: 2.5,
                        background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                      }}
                    >
                      Sign Up
                    </Button>
                  </>
                ) : (
                  <Button
                    onClick={handleLogout}
                    variant="outlined"
                    color="error"
                    startIcon={<LogoutRoundedIcon fontSize="small" />}
                    sx={{
                      textTransform: "none",
                      fontWeight: 600,
                      borderRadius: 99,
                      px: 2,
                    }}
                  >
                    Logout
                  </Button>
                )}
              </>
            )}

            {/* Mobile Hamburger Menu */}
            {isMobile && (
              <IconButton onClick={() => setDrawerOpen(true)} color="inherit" aria-label="Open menu">
                <MenuRoundedIcon />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 260,
            p: 2,
            backgroundColor: isDark ? "#121218" : "#ffffff",
            color: isDark ? "#f8fafc" : "#0f172a",
          },
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 800, mb: 1.5, px: 1 }}>
          BlogsApp
        </Typography>
        <Divider sx={{ mb: 1.5 }} />

        {isLoggedIn ? (
          <List disablePadding>
            {NAV_ITEMS.map(({ label, path, icon }) => {
              const active = isActive(path);
              return (
                <ListItemButton
                  key={path}
                  component={Link}
                  to={path}
                  selected={active}
                  onClick={() => setDrawerOpen(false)}
                  sx={{ borderRadius: 2, mb: 0.5 }}
                >
                  <ListItemIcon sx={{ minWidth: 36, color: active ? "#6366f1" : "inherit" }}>
                    {icon}
                  </ListItemIcon>
                  <ListItemText primary={label} primaryTypographyProps={{ fontWeight: active ? 700 : 500 }} />
                </ListItemButton>
              );
            })}
            <Divider sx={{ my: 1.5 }} />
            <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, color: "error.main" }}>
              <ListItemIcon sx={{ minWidth: 36, color: "error.main" }}>
                <LogoutRoundedIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary="Logout" primaryTypographyProps={{ fontWeight: 600 }} />
            </ListItemButton>
          </List>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Button fullWidth variant="outlined" onClick={() => goToAuth(false)} sx={{ borderRadius: 99 }}>
              Login
            </Button>
            <Button
              fullWidth
              variant="contained"
              onClick={() => goToAuth(true)}
              sx={{ borderRadius: 99, background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)" }}
            >
              Sign Up
            </Button>
          </Box>
        )}
      </Drawer>
    </>
  );
};

export default Header;