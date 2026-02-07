import React, { useState } from "react";
import {
  Box,
  CssBaseline,
  IconButton,
  Avatar,
  Typography,
} from "@mui/material";
import { Menu as MenuIcon } from "@mui/icons-material";
import { AdminSidebar } from "../components/AdminSidebar";
import { colors } from "../../../theme/colors";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Box
      sx={{ display: "flex", minHeight: "100vh", bgcolor: colors.surface.main }}
    >
      <CssBaseline />
      {/* Desktop Sidebar */}
      <Box sx={{ display: { xs: "none", sm: "block" } }}>
        <AdminSidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
      </Box>
      {/* Mobile Sidebar */}
      <Box sx={{ display: { xs: "block", sm: "none" } }}>
        <AdminSidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 0,
          width: { xs: "100%", sm: `calc(100% - 280px)` },
          minHeight: "100vh",
          overflow: "auto",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Mobile Header */}
        <Box
          sx={{
            display: { xs: "flex", sm: "none" },
            alignItems: "center",
            justifyContent: "space-between",
            p: 2,
            backgroundColor: colors.surface.card,
            borderBottom: `1px solid ${colors.border.subtle}`,
            position: "sticky",
            top: 0,
            zIndex: 100,
          }}
        >
          {/* Hamburger Menu */}
          <IconButton
            onClick={toggleSidebar}
            sx={{
              color: colors.text.primary,
              "&:hover": {
                backgroundColor: colors.surface.hover,
              },
            }}
          >
            <MenuIcon />
          </IconButton>

          {/* User Profile - Avatar and Name */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0 }}>
              <Typography
                variant="subtitle2"
                sx={{
                  color: colors.text.primary,
                  fontWeight: 600,
                  lineHeight: 1,
                }}
              >
                Admin User
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: colors.text.secondary, lineHeight: 1 }}
              >
                admin@axiom.ai
              </Typography>
            </Box>
            <Avatar
              src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
              sx={{
                width: 36,
                height: 36,
                border: `2px solid ${colors.primary.blue}`,
              }}
            />
          </Box>
        </Box>

        {/* Main Content */}
        <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, flexGrow: 1 }}>{children}</Box>
      </Box>
    </Box>
  );
};
