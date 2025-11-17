const express = require('express');
const Comment = require('../models/Comment');
const Task = require('../models/Task');
const Project = require('../models/Project');
const auth = require('../middleware/auth');

const router = express.Router();

// Create comment
router.post('/', auth, async (req, res) => {
  const { content, task } = req.body;

  try {
    const taskDoc = await Task.findById(task);
    if (!taskDoc) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const project = await Project.findById(taskDoc.project);
    if (!project.members.includes(req.user.id)) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const comment = new Comment({
      content,
      author: req.user.id,
      task
    });
    await comment.save();
    await comment.populate('author', 'username');
    res.json(comment);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get comments for a task
router.get('/task/:taskId', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const project = await Project.findById(task.project);
    if (!project.members.includes(req.user.id)) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const comments = await Comment.find({ task: req.params.taskId }).populate('author', 'username').sort({ createdAt: 1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
