import {
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  Button,
  Container,
  useTheme,
  useMediaQuery,
  Typography,
  Divider,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  Brightness4,
  Brightness7,
  Download,
  Home,
  Person,
  Work,
  Code,
  Build,
  EmojiEvents,
  School,
  Mail,
} from "@mui/icons-material";
import { useScrollPosition } from "../../hooks/useScrollPosition";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useState } from "react";

const navItems = [
  { label: "Home", id: "home", icon: <Home fontSize="small" /> },
  { label: "About", id: "about", icon: <Person fontSize="small" /> },
  { label: "Experience", id: "experience", icon: <Work fontSize="small" /> },
  { label: "Projects", id: "projects", icon: <Code fontSize="small" /> },
  { label: "Skills", id: "skills", icon: <Build fontSize="small" /> },
  {
    label: "Achievements",
    id: "achievements",
    icon: <EmojiEvents fontSize="small" />,
  },
  { label: "Education", id: "education", icon: <School fontSize="small" /> },
  { label: "Contact", id: "contact", icon: <Mail fontSize="small" /> },
];

const sectionIds = navItems.map((item) => item.id);

const Navbar = ({ mode, toggleColorMode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollPosition = useScrollPosition();
  const activeSection = useActiveSection(sectionIds);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const isScrolled = scrollPosition > 50;

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  const drawer = (
    <Box
      sx={{
        textAlign: "center",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Drawer Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 2,
          py: 1.5,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <IconButton onClick={handleDrawerToggle} size="small">
          <CloseIcon />
        </IconButton>
      </Box>

      {/* Drawer Menu */}
      <List sx={{ flex: 1, pt: 1 }}>
        {navItems.map((item) => (
          <ListItem key={item.id} disablePadding>
            <ListItemButton
              onClick={() => scrollToSection(item.id)}
              sx={{
                py: 1.5,
                px: 3,
                mx: 1,
                borderRadius: 2,
                mb: 0.5,
                color:
                  activeSection === item.id ? "primary.main" : "text.primary",
                bgcolor:
                  activeSection === item.id
                    ? "rgba(37, 99, 235, 0.08)"
                    : "transparent",
                "&:hover": {
                  bgcolor: "rgba(37, 99, 235, 0.05)",
                },
              }}
            >
              <Box
                sx={{
                  mr: 2,
                  color:
                    activeSection === item.id
                      ? "primary.main"
                      : "text.secondary",
                }}
              >
                {item.icon}
              </Box>
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontWeight: activeSection === item.id ? 600 : 400,
                  fontSize: "0.95rem",
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        background: isScrolled
          ? mode === "light"
            ? "rgba(255, 255, 255, 0.95)"
            : "rgba(15, 23, 42, 0.95)"
          : "transparent",
        backdropFilter: isScrolled ? "blur(20px)" : "none",
        borderBottom: isScrolled ? "1px solid" : "none",
        borderColor: "divider",
        transition: "all 0.3s ease",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            justifyContent: "space-between",
            minHeight: { xs: 64, md: 72 },
          }}
        >
          {/* Logo */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography
              component="div"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "1.3rem", md: "1.5rem" },
                letterSpacing: 3,
                background: "linear-gradient(45deg, #2563eb, #0d9488)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                cursor: "pointer",
                fontFamily: "'Poppins', sans-serif",
              }}
              onClick={() => scrollToSection("home")}
            >
              JATIN
            </Typography>
          </Box>

          {/* Desktop Menu */}
          {!isMobile && (
            <Box sx={{ display: "flex", gap: 0.5, alignItems: "center" }}>
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  size="small"
                  sx={{
                    color:
                      activeSection === item.id
                        ? "primary.main"
                        : "text.secondary",
                    fontWeight: activeSection === item.id ? 600 : 400,
                    fontSize: "0.85rem",
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 2,
                    textTransform: "none",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      color: "primary.main",
                      bgcolor: "rgba(37, 99, 235, 0.05)",
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}

              <Divider
                orientation="vertical"
                flexItem
                sx={{ mx: 1, height: 24, alignSelf: "center" }}
              />

              <IconButton
                onClick={toggleColorMode}
                size="small"
                sx={{
                  ml: 1,
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                  color: "text.primary",
                  "&:hover": {
                    bgcolor: "rgba(37, 99, 235, 0.05)",
                  },
                }}
              >
                {mode === "dark" ? (
                  <Brightness7 fontSize="small" />
                ) : (
                  <Brightness4 fontSize="small" />
                )}
              </IconButton>
            </Box>
          )}

          {/* Mobile Icons */}
          {isMobile && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                onClick={toggleColorMode}
                size="small"
                sx={{
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                  color: "text.primary",
                }}
              >
                {mode === "dark" ? (
                  <Brightness7 fontSize="small" />
                ) : (
                  <Brightness4 fontSize="small" />
                )}
              </IconButton>

              <IconButton
                onClick={handleDrawerToggle}
                size="small"
                sx={{
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                  color: "text.primary",
                }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          )}
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          "& .MuiDrawer-paper": {
            boxSizing: "border-box",
            width: 300,
            borderRadius: "16px 0 0 16px",
          },
        }}
      >
        {drawer}
      </Drawer>
    </AppBar>
  );
};

export default Navbar;
