import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  CircularProgress,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { ArrowBack as ArrowBackIcon, Save as SaveIcon } from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useSnackbar } from 'notistack';
import { format } from 'date-fns';
import { workLogApi, workTypeApi } from '../services/api';
import { WorkType, WorkLogFormData } from '../types';

// Validation schema
const workLogSchema = z.object({
  workDate: z.string().min(1, 'Date is required'),
  workType: z.string().min(1, 'Work type is required'),
  volume: z.number().positive('Volume must be positive'),
  unit: z.string().min(1, 'Unit is required'),
  workerName: z.string().min(1, 'Worker name is required'),
});

type WorkLogFormValues = z.infer<typeof workLogSchema>;

const EditWorkLogPage = () => {
  const { id } = useParams<{ id: string }>();
  const [workTypes, setWorkTypes] = useState<WorkType[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm<WorkLogFormValues>({
    resolver: zodResolver(workLogSchema),
    defaultValues: {
      workDate: format(new Date(), 'yyyy-MM-dd'),
      workType: '',
      volume: 0,
      unit: '',
      workerName: '',
    },
  });

  const selectedWorkType = watch('workType');

  useEffect(() => {
    if (id) {
      fetchWorkLog(parseInt(id));
    }
    fetchWorkTypes();
  }, [id]);

  useEffect(() => {
    if (selectedWorkType && workTypes.length > 0) {
      const workType = workTypes.find((type) => type.name === selectedWorkType);
      if (workType?.defaultUnit) {
        setValue('unit', workType.defaultUnit);
      }
    }
  }, [selectedWorkType, workTypes, setValue]);

  const fetchWorkLog = async (workLogId: number) => {
    try {
      setLoading(true);
      const workLog = await workLogApi.getById(workLogId);
      reset({
        workDate: workLog.workDate,
        workType: workLog.workType,
        volume: workLog.volume,
        unit: workLog.unit,
        workerName: workLog.workerName,
      });
    } catch (error) {
      enqueueSnackbar('Failed to load work log', { variant: 'error' });
      console.error('Error fetching work log:', error);
      navigate('/work-logs');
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

  const onSubmit = async (data: WorkLogFormValues) => {
    if (!id) return;

    try {
      setSubmitting(true);
      await workLogApi.update(parseInt(id), data);
      enqueueSnackbar('Work log updated successfully', { variant: 'success' });
      navigate('/work-logs');
    } catch (error: any) {
      console.error('Error updating work log:', error);
      
      if (error.response?.data?.errors) {
        error.response.data.errors.forEach((err: any) => {
          enqueueSnackbar(err.msg, { variant: 'error' });
        });
      } else {
        enqueueSnackbar('Failed to update work log', { variant: 'error' });
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Button
          component={Link}
          to="/work-logs"
          startIcon={<ArrowBackIcon />}
          sx={{ mr: 2 }}
        >
          Back
        </Button>
        <Typography variant="h4" component="h1">
          Edit Work Log
        </Typography>
      </Box>

      <Paper sx={{ p: 4 }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Controller
                name="workDate"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    label="Work Date"
                    value={field.value ? new Date(field.value) : null}
                    onChange={(date) => field.onChange(date ? format(date, 'yyyy-MM-dd') : '')}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        error: !!errors.workDate,
                        helperText: errors.workDate?.message,
                      },
                    }}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="workType"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.workType}>
                    <InputLabel>Work Type</InputLabel>
                    <Select
                      {...field}
                      label="Work Type"
                    >
                      <MenuItem value="">
                        <em>Select work type</em>
                      </MenuItem>
                      {workTypes.map((type) => (
                        <MenuItem key={type.id} value={type.name}>
                          {type.name}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.workType && (
                      <Alert severity="error" sx={{ mt: 1 }}>
                        {errors.workType.message}
                      </Alert>
                    )}
                  </FormControl>
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="volume"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Volume"
                    type="number"
                    fullWidth
                    error={!!errors.volume}
                    helperText={errors.volume?.message}
                    onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                    InputProps={{
                      inputProps: { min: 0, step: 0.01 },
                    }}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="unit"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.unit}>
                    <InputLabel>Unit</InputLabel>
                    <Select
                      {...field}
                      label="Unit"
                    >
                      <MenuItem value="м³">м³</MenuItem>
                      <MenuItem value="м²">м²</MenuItem>
                      <MenuItem value="т">т</MenuItem>
                      <MenuItem value="шт">шт</MenuItem>
                      <MenuItem value="м">м</MenuItem>
                      <MenuItem value="кг">кг</MenuItem>
                      <MenuItem value="л">л</MenuItem>
                    </Select>
                    {errors.unit && (
                      <Alert severity="error" sx={{ mt: 1 }}>
                        {errors.unit.message}
                      </Alert>
                    )}
                  </FormControl>
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Controller
                name="workerName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Worker Name"
                    fullWidth
                    error={!!errors.workerName}
                    helperText={errors.workerName?.message}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button
                  component={Link}
                  to="/work-logs"
                  variant="outlined"
                  disabled={submitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={submitting ? <CircularProgress size={20} /> : <SaveIcon />}
                  disabled={submitting}
                >
                  {submitting ? 'Saving...' : 'Save Changes'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>

      <Box sx={{ mt: 4 }}>
        <Alert severity="info">
          <Typography variant="body2">
            <strong>Note:</strong> All fields are required. The work type selection will automatically
            suggest the default unit if available.
          </Typography>
        </Alert>
      </Box>
    </Box>
  );
};

export default EditWorkLogPage;