import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
} from '@mui/material';
import {
  DataGrid,
  GridColDef,
  GridToolbar,
  GridFilterModel,
  GridSortModel,
} from '@mui/x-data-grid';
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  FilterList as FilterIcon,
  Clear as ClearIcon,
  CalendarToday as CalendarIcon,
} from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Link } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { workLogApi, workTypeApi } from '../services/api';
import { WorkLog, WorkLogFilters, WorkType } from '../types';

const WorkLogListPage = () => {
  const [workLogs, setWorkLogs] = useState<WorkLog[]>([]);
  const [workTypes, setWorkTypes] = useState<WorkType[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedWorkLog, setSelectedWorkLog] = useState<WorkLog | null>(null);
  const [filters, setFilters] = useState<WorkLogFilters>({});
  const [filterModel, setFilterModel] = useState<GridFilterModel>({ items: [] });
  const [sortModel, setSortModel] = useState<GridSortModel>([{ field: 'workDate', sort: 'desc' }]);
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    fetchWorkLogs();
    fetchWorkTypes();
  }, [filters]);

  const fetchWorkLogs = async () => {
    try {
      setLoading(true);
      const data = await workLogApi.getAll(filters);
      setWorkLogs(data);
    } catch (error) {
      enqueueSnackbar('Failed to load work logs', { variant: 'error' });
      console.error('Error fetching work logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchWorkTypes = async () => {
    try {
      const data = await workTypeApi.getAll();
      setWorkTypes(data);
    } catch (error) {
      console.error('Error fetching work types:', error);
    }
  };

  const handleDelete = async () => {
    if (!selectedWorkLog) return;

    try {
      await workLogApi.delete(selectedWorkLog.id);
      enqueueSnackbar('Work log deleted successfully', { variant: 'success' });
      fetchWorkLogs();
    } catch (error) {
      enqueueSnackbar('Failed to delete work log', { variant: 'error' });
      console.error('Error deleting work log:', error);
    } finally {
      setDeleteDialogOpen(false);
      setSelectedWorkLog(null);
    }
  };

  const handleFilterApply = () => {
    setFilterDialogOpen(false);
    fetchWorkLogs();
  };

  const handleFilterClear = () => {
    setFilters({});
    setFilterDialogOpen(false);
  };

  const columns: GridColDef[] = [
    {
      field: 'workDate',
      headerName: 'Date',
      width: 120,
      valueFormatter: (params) => format(new Date(params.value), 'dd.MM.yyyy', { locale: ru }),
    },
    {
      field: 'workType',
      headerName: 'Work Type',
      width: 200,
    },
    {
      field: 'volume',
      headerName: 'Volume',
      width: 120,
      valueFormatter: (params) => `${params.value} ${params.row.unit}`,
    },
    {
      field: 'workerName',
      headerName: 'Worker',
      width: 200,
    },
    {
      field: 'createdAt',
      headerName: 'Created',
      width: 150,
      valueFormatter: (params) => format(new Date(params.value), 'dd.MM.yyyy', { locale: ru }),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <Box>
          <IconButton
            component={Link}
            to={`/work-logs/${params.row.id}/edit`}
            size="small"
            color="primary"
          >
            <EditIcon />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={() => {
              setSelectedWorkLog(params.row);
              setDeleteDialogOpen(true);
            }}
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Work Logs
        </Typography>
        <Box>
          <Button
            variant="outlined"
            startIcon={<FilterIcon />}
            onClick={() => setFilterDialogOpen(true)}
            sx={{ mr: 2 }}
          >
            Filters
          </Button>
          <Button
            variant="contained"
            component={Link}
            to="/work-logs/add"
          >
            Add New Entry
          </Button>
        </Box>
      </Box>

      {Object.keys(filters).length > 0 && (
        <Paper sx={{ p: 2, mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="subtitle2">Active filters:</Typography>
            {filters.startDate && (
              <Chip
                label={`From: ${format(new Date(filters.startDate), 'dd.MM.yyyy', { locale: ru })}`}
                onDelete={() => setFilters({ ...filters, startDate: undefined })}
                size="small"
              />
            )}
            {filters.endDate && (
              <Chip
                label={`To: ${format(new Date(filters.endDate), 'dd.MM.yyyy', { locale: ru })}`}
                onDelete={() => setFilters({ ...filters, endDate: undefined })}
                size="small"
              />
            )}
            {filters.workType && (
              <Chip
                label={`Type: ${filters.workType}`}
                onDelete={() => setFilters({ ...filters, workType: undefined })}
                size="small"
              />
            )}
            {filters.workerName && (
              <Chip
                label={`Worker: ${filters.workerName}`}
                onDelete={() => setFilters({ ...filters, workerName: undefined })}
                size="small"
              />
            )}
            <Button
              size="small"
              startIcon={<ClearIcon />}
              onClick={handleFilterClear}
              sx={{ ml: 'auto' }}
            >
              Clear All
            </Button>
          </Box>
        </Paper>
      )}

      <Paper sx={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={workLogs}
          columns={columns}
          loading={loading}
          filterModel={filterModel}
          onFilterModelChange={setFilterModel}
          sortModel={sortModel}
          onSortModelChange={setSortModel}
          slots={{ toolbar: GridToolbar }}
          slotProps={{
            toolbar: {
              showQuickFilter: true,
            },
          }}
          initialState={{
            pagination: {
              paginationModel: { page: 0, pageSize: 10 },
            },
          }}
          pageSizeOptions={[5, 10, 25, 50]}
          disableRowSelectionOnClick
        />
      </Paper>

      {/* Filter Dialog */}
      <Dialog open={filterDialogOpen} onClose={() => setFilterDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Filter Work Logs</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <DatePicker
                label="Start Date"
                value={filters.startDate ? new Date(filters.startDate) : null}
                onChange={(date) => setFilters({ ...filters, startDate: date ? format(date, 'yyyy-MM-dd') : undefined })}
                slotProps={{ textField: { fullWidth: true } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <DatePicker
                label="End Date"
                value={filters.endDate ? new Date(filters.endDate) : null}
                onChange={(date) => setFilters({ ...filters, endDate: date ? format(date, 'yyyy-MM-dd') : undefined })}
                slotProps={{ textField: { fullWidth: true } }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Work Type</InputLabel>
                <Select
                  value={filters.workType || ''}
                  label="Work Type"
                  onChange={(e) => setFilters({ ...filters, workType: e.target.value || undefined })}
                >
                  <MenuItem value="">All</MenuItem>
                  {workTypes.map((type) => (
                    <MenuItem key={type.id} value={type.name}>
                      {type.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Worker Name"
                value={filters.workerName || ''}
                onChange={(e) => setFilters({ ...filters, workerName: e.target.value || undefined })}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setFilterDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleFilterClear} color="error">Clear</Button>
          <Button onClick={handleFilterApply} variant="contained">Apply</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Work Log</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete the work log from{' '}
            {selectedWorkLog && format(new Date(selectedWorkLog.workDate), 'dd.MM.yyyy', { locale: ru })}?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default WorkLogListPage;