import React from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  InputAdornment,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  Avatar,
  Chip,
  IconButton,
  Pagination,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import AddIcon from "@mui/icons-material/Add";

const users = [
  {
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    role: "Admin",
    status: "Active",
    joined: "May 12, 2024",
    avatar: "https://i.pravatar.cc/150?img=1",
  },
  {
    name: "Michael Brown",
    email: "michael.b@email.com",
    role: "Editor",
    status: "Active",
    joined: "May 10, 2024",
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Emily Davis",
    email: "emily.d@email.com",
    role: "Viewer",
    status: "Active",
    joined: "May 8, 2024",
    avatar: "https://i.pravatar.cc/150?img=5",
  },
  {
    name: "David Wilson",
    email: "david.w@email.com",
    role: "Editor",
    status: "Inactive",
    joined: "May 5, 2024",
    avatar: "https://i.pravatar.cc/150?img=15",
  },
  {
    name: "Jessica Lee",
    email: "jessica.l@email.com",
    role: "Viewer",
    status: "Active",
    joined: "May 2, 2024",
    avatar: "https://i.pravatar.cc/150?img=20",
  },
  {
    name: "Daniel Martinez",
    email: "daniel.m@email.com",
    role: "Editor",
    status: "Active",
    joined: "Apr 30, 2024",
    avatar: "https://i.pravatar.cc/150?img=14",
  },
  {
    name: "Sophia Taylor",
    email: "sophia.t@email.com",
    role: "Viewer",
    status: "Inactive",
    joined: "Apr 28, 2024",
    avatar: "https://i.pravatar.cc/150?img=25",
  },
  {
    name: "James Anderson",
    email: "james.a@email.com",
    role: "Admin",
    status: "Active",
    joined: "Apr 25, 2024",
    avatar: "https://i.pravatar.cc/150?img=18",
  },
];

const roleStyles = {
  Admin: {
    bgcolor: "#F3E8FF",
    color: "#7C3AED",
  },
  Editor: {
    bgcolor: "#DBEAFE",
    color: "#2563EB",
  },
  Viewer: {
    bgcolor: "#FEF3C7",
    color: "#D97706",
  },
};

const statusStyles = {
  Active: {
    bgcolor: "#DCFCE7",
    color: "#16A34A",
  },
  Inactive: {
    bgcolor: "#FEE2E2",
    color: "#DC2626",
  },
};

export default function App() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F8FAFC",
        p: 3,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          borderRadius: "24px",
          border: "1px solid #E5E7EB",
          p: 4,
          bgcolor: "#fff",
        }}
      >
        {/* Header */}
        <Box sx={{ mb: 5 }}>
          <Typography
            sx={{
              fontSize: "40px",
              fontWeight: 700,
              color: "#111827",
              textAlign: "left",
              mb: 1,
            }}
          >
            Users
          </Typography>

          <Typography
            sx={{
              color: "#6B7280",
              fontSize: "17px",
              textAlign: "left",
            }}
          >
            Manage and view all registered users in your platform.
          </Typography>
        </Box>

        {/* Search + Buttons */}
        <Box
          sx={{
            mb: 4,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <TextField
            placeholder="🔍 Search users..."
            sx={{
              width: 420,
              "& .MuiOutlinedInput-root": {
                height: 54,
                borderRadius: "12px",
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#9CA3AF" }} />
                </InputAdornment>
              ),
            }}
          />

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              sx={{
                height: 54,
                px: 3,
                borderRadius: "12px",
                textTransform: "none",
                borderColor: "#E5E7EB",
                color: "#374151",
              }}
            >
              Filter
            </Button>

            <Button
              startIcon={<AddIcon />}
              sx={{
                height: 54,
                px: 4,
                borderRadius: "12px",
                textTransform: "none",
                color: "#fff",
                background:
                  "linear-gradient(90deg,#8B5CF6,#6D28D9)",
                "&:hover": {
                  background:
                    "linear-gradient(90deg,#8B5CF6,#6D28D9)",
                },
              }}
            >
              Add User
            </Button>
          </Box>
        </Box>

        {/* Table */}
        <TableContainer
          sx={{
            border: "1px solid #ECECEC",
            borderRadius: "16px",
            overflow: "hidden",
          }}
        >
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#FAFAFA" }}>
                <TableCell>
                  <Checkbox />
                </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>User</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Role</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Joined</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {users.map((user, index) => (
                <TableRow key={index} hover>
                  <TableCell>
                    <Checkbox />
                  </TableCell>

                  <TableCell>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <Avatar src={user.avatar} />
                      <Typography fontWeight={500}>
                        {user.name}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell>{user.email}</TableCell>

                  <TableCell>
                    <Chip
                      label={user.role}
                      size="small"
                      sx={{
                        ...roleStyles[user.role],
                        borderRadius: "8px",
                        fontWeight: 500,
                      }}
                    />
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={user.status}
                      size="small"
                      sx={{
                        ...statusStyles[user.status],
                        borderRadius: "8px",
                        fontWeight: 500,
                      }}
                    />
                  </TableCell>

                  <TableCell>{user.joined}</TableCell>

                  <TableCell align="right">
                    <IconButton>
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Footer */}
        <Box
          sx={{
            mt: 3,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography color="#6B7280">
            Showing 1 to 8 of 24 users
          </Typography>

          <Pagination count={3} page={1} shape="rounded" />
        </Box>
      </Paper>
    </Box>
  );
}