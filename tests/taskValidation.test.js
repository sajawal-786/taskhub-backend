const test = require('node:test');
const assert = require('node:assert/strict');
const {
  validateCreateTask,
  validateUpdateTask,
  isValidTaskId
} = require('../utils/taskValidation');

test('accepts a valid new task', () => {
  assert.equal(validateCreateTask({ title: 'Study Azure' }), null);
});

test('rejects an empty task title', () => {
  assert.equal(
    validateCreateTask({ title: '   ' }),
    'Title is required'
  );
});

test('rejects an invalid task status', () => {
  assert.equal(
    validateCreateTask({ title: 'Test', status: 'unknown' }),
    'Status must be pending or completed'
  );
});

test('rejects a non-string description', () => {
  assert.equal(
    validateCreateTask({ title: 'Test', description: 123 }),
    'Description must be a string'
  );
});

test('accepts a valid task update', () => {
  assert.equal(validateUpdateTask({ status: 'completed' }), null);
});

test('rejects an empty update', () => {
  assert.equal(
    validateUpdateTask({}),
    'At least one field is required'
  );
});

test('accepts positive integer task IDs only', () => {
  assert.equal(isValidTaskId('12'), true);
  assert.equal(isValidTaskId('0'), false);
  assert.equal(isValidTaskId('abc'), false);
  assert.equal(isValidTaskId('-2'), false);
});
