const allowedStatuses = ['pending', 'completed'];

function validateCreateTask(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'A valid JSON object is required';
  }

  if (typeof body.title !== 'string' || !body.title.trim()) {
    return 'Title is required';
  }

  if (body.description !== undefined && typeof body.description !== 'string') {
    return 'Description must be a string';
  }

  if (body.status !== undefined && !allowedStatuses.includes(body.status)) {
    return 'Status must be pending or completed';
  }

  return null;
}

function validateUpdateTask(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return 'A valid JSON object is required';
  }

  if (Object.keys(body).length === 0) {
    return 'At least one field is required';
  }

  if (body.title !== undefined &&
      (typeof body.title !== 'string' || !body.title.trim())) {
    return 'Title must be a non-empty string';
  }

  if (body.description !== undefined && typeof body.description !== 'string') {
    return 'Description must be a string';
  }

  if (body.status !== undefined && !allowedStatuses.includes(body.status)) {
    return 'Status must be pending or completed';
  }

  return null;
}

function isValidTaskId(id) {
  return /^[1-9]\d*$/.test(id);
}

module.exports = { validateCreateTask, validateUpdateTask, isValidTaskId };
