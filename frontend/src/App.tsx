import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Container, Box, Typography, AppBar, Toolbar, Button } from '@mui/material';
import { Construction, List, Add } from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import WorkLogListPage from './pages/WorkLogListPage';
import AddWorkLogPage from './pages/AddWorkLogPage';
import EditWorkLogPage from './pages/EditWorkLogPage';
import { Link } from 'react-router-dom';

function App() {
  const { enqueueSnackbar } = useSnackbar();

  return (
    <Router>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <AppBar position="static">
          <Toolbar>
            <Construction sx={{ mr: 2 }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Construction Work Journal
            </Typography>
            <Button
              color="inherit"
              component={Link}
              to="/work-logs"
              startIcon={<List />}
            >
              Work Logs
            </Button>
            <Button
              color="inherit"
              component={Link}
              to="/work-logs/add"
              startIcon={<Add />}
            >
              Add Entry
            </Button>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg" sx={{ mt: 4, mb: 4, flex: 1 }}>
          <Routes>
            <Route path="/" element={<Navigate to="/work-logs" replace />} />
            <Route path="/work-logs" element={<WorkLogListPage />} />
            <Route path="/work-logs/add" element={<AddWorkLogPage />} />
            <Route path="/work-logs/:id/edit" element={<EditWorkLogPage />} />
          </Routes>
        </Container>

        <Box
          component="footer"
          sx={{
            py: 3,
            px: 2,
            mt: 'auto',
            backgroundColor: (theme) =>
              theme.palette.mode === 'light'
                ? theme.palette.grey[200]
                : theme.palette.grey[800],
          }}
        >
          <Container maxWidth="lg">
            <Typography variant="body2" color="text.secondary" align="center">
              © {new Date().getFullYear()} Construction Work Journal. All rights reserved.
            </Typography>
          </Container>
        </Box>
      </Box>
    </Router>
  );
}

export default App;