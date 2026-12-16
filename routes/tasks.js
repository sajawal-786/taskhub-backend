const express = require('express');
const pool = require('../config/db');
const {
  validateCreateTask,
  validateUpdateTask,
  isValidTaskId
} = require('../utils/taskValidation');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tasks ORDER BY id DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Fetch tasks error:', error);
    res.status(500).json({ message: 'Failed to fetch tasks' });
  }
});

router.post('/', async (req, res) => {
  const validationError = validateCreateTask(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  try {
    const { title, description, status } = req.body;
    const result = await pool.query(
      `INSERT INTO tasks (title, description, status)
       VALUES ($1, $2, $3) RETURNING *`,
      [title.trim(), description || '', status || 'pending']
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ message: 'Failed to create task' });
  }
});

router.patch('/:id', async (req, res) => {
  if (!isValidTaskId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid task ID' });
  }

  const validationError = validateUpdateTask(req.body);
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  try {
    const { title, description, status } = req.body;
    const result = await pool.query(
      `UPDATE tasks
       SET title = COALESCE($1, title),
           description = COALESCE($2, description),
           status = COALESCE($3, status)
       WHERE id = $4 RETURNING *`,
      [
        title === undefined ? null : title.trim(),
        description === undefined ? null : description,
        status === undefined ? null : status,
        req.params.id
      ]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ message: 'Failed to update task' });
  }
});

router.delete('/:id', async (req, res) => {
  if (!isValidTaskId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid task ID' });
  }

  try {
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 RETURNING *',
      [req.params.id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: 'Failed to delete task' });
  }
});

module.exports = router;
