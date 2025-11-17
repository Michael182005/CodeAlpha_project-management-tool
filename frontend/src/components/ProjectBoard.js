import React, { useState, useEffect } from 'react';
import { Container, Typography, Button, Grid, Card, CardContent, CardActions, Dialog, DialogTitle, DialogContent, TextField, DialogActions, Select, MenuItem, FormControl, InputLabel, Box, Chip } from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

function ProjectBoard() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [open, setOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', description: '', status: 'todo', priority: 'medium' });

  useEffect(() => {
    fetchTasks();
    socket.emit('join-project', id);

    socket.on('task-updated', (data) => {
      fetchTasks();
    });

    return () => {
      socket.off('task-updated');
    };
  }, [id]);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`http://localhost:5000/api/tasks/project/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateTask = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/tasks', { ...newTask, project: id }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOpen(false);
      setNewTask({ title: '', description: '', status: 'todo', priority: 'medium' });
      fetchTasks();
      socket.emit('task-update', { projectId: id });
    } catch (err) {
      console.error(err);
    }
  };

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5000/api/tasks/${taskId}`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchTasks();
      socket.emit('task-update', { projectId: id });
    } catch (err) {
      console.error(err);
    }
  };

  const getTasksByStatus = (status) => tasks.filter(task => task.status === status);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Button variant="outlined" onClick={() => navigate('/dashboard')} sx={{ mb: 2 }}>
        Back to Dashboard
      </Button>
      <Typography variant="h4" component="h1" gutterBottom>
        Project Board
      </Typography>
      <Button variant="contained" onClick={() => setOpen(true)} sx={{ mb: 2 }}>
        Create New Task
      </Button>
      <Grid container spacing={3}>
        {['todo', 'in-progress', 'done'].map((status) => (
          <Grid item xs={12} md={4} key={status}>
            <Typography variant="h6" gutterBottom>
              {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
            </Typography>
            <Box sx={{ minHeight: 400, border: '1px solid #ddd', borderRadius: 1, p: 1 }}>
              {getTasksByStatus(status).map((task) => (
                <Card key={task._id} sx={{ mb: 1 }}>
                  <CardContent>
                    <Typography variant="h6">{task.title}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {task.description}
                    </Typography>
                    <Chip label={task.priority} color={getPriorityColor(task.priority)} size="small" sx={{ mt: 1 }} />
                  </CardContent>
                  <CardActions>
                    {status !== 'todo' && (
                      <Button size="small" onClick={() => updateTaskStatus(task._id, 'todo')}>
                        Move to Todo
                      </Button>
                    )}
                    {status !== 'in-progress' && (
                      <Button size="small" onClick={() => updateTaskStatus(task._id, 'in-progress')}>
                        Move to In Progress
                      </Button>
                    )}
                    {status !== 'done' && (
                      <Button size="small" onClick={() => updateTaskStatus(task._id, 'done')}>
                        Move to Done
                      </Button>
                    )}
                  </CardActions>
                </Card>
              ))}
            </Box>
          </Grid>
        ))}
      </Grid>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Create New Task</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            id="title"
            label="Task Title"
            fullWidth
            variant="standard"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          />
          <TextField
            margin="dense"
            id="description"
            label="Description"
            fullWidth
            variant="standard"
            value={newTask.description}
            onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
          />
          <FormControl fullWidth margin="dense">
            <InputLabel>Status</InputLabel>
            <Select
              value={newTask.status}
              label="Status"
              onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
            >
              <MenuItem value="todo">Todo</MenuItem>
              <MenuItem value="in-progress">In Progress</MenuItem>
              <MenuItem value="done">Done</MenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth margin="dense">
            <InputLabel>Priority</InputLabel>
            <Select
              value={newTask.priority}
              label="Priority"
              onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
            >
              <MenuItem value="low">Low</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="high">High</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleCreateTask}>Create</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default ProjectBoard;
