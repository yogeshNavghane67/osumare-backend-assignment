const VALID_STATUSES = ['pending', 'in-progress', 'completed'];

function validateTaskPayload(req, res, next) {
  const title = req.body.title;
  const description = req.body.description;
  const status = req.body.status;

  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({
      error: 'Validation failed: "title" is required and must be a non-empty string.'
    });
  }

  if (!description || typeof description !== 'string' || description.trim() === '') {
    return res.status(400).json({
      error: 'Validation failed: "description" is required and must be a non-empty string.'
    });
  }

  if (status !== undefined) {
    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        error: 'Validation failed: "status" must be one of (pending, in-progress, completed).'
      });
    }
  }

  next();
}

module.exports = validateTaskPayload;