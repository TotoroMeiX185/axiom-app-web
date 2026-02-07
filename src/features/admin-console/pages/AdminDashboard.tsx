import { Box, Typography, Button, Container } from "@mui/material";
import { AdminLayout } from "../layouts/AdminLayout";
import { StatsGrid } from "../components/StatsGrid";
import { ProjectGrid } from "../components/ProjectGrid";
import { Add } from "@mui/icons-material";
import { colors } from "../../../theme/colors";

export const AdminDashboard = () => {
  return (
    <AdminLayout>
      <Container maxWidth="xl" disableGutters>
        {/* Header Section */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            justifyContent: { xs: "flex-start", md: "space-between" },
            alignItems: { xs: "flex-start", md: "center" },
            mb: 5,
            gap: { xs: 2, md: 0 },
          }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                color: colors.text.primary,
                mb: 1,
              }}
            >
              Dashboard Overview
            </Typography>
            <Typography variant="body1" sx={{ color: colors.text.secondary }}>
              Welcome back, Admin. Here's what's happening today.
            </Typography>
          </Box>
        </Box>

        {/* Stats Section */}
        <Box sx={{ mb: 6 }}>
          <StatsGrid />
        </Box>

        {/* Main Content Section - Project Grid */}
        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: { xs: "flex-start", sm: "space-between" },
              alignItems: { xs: "flex-start", sm: "center" },
              mb: 3,
              gap: { xs: 2, sm: 0 },
              width: "100%",
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 600 }}>
              Active Projects
            </Typography>
            <Button
              variant="text"
              color="primary"
              sx={{ whiteSpace: "nowrap" }}
            >
              View All Projects
            </Button>
          </Box>
          <ProjectGrid />
        </Box>
      </Container>
    </AdminLayout>
  );
};
