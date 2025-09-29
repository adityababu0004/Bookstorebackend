import { body, validationResult } from 'express-validator';

const frontendValidator = [
  body('companyName')
    .notEmpty().withMessage('Company name is required')
    .isString().withMessage('Company name must be a string'),

  body('title')
    .notEmpty().withMessage('Title is required')
    .isString().withMessage('Title must be a string'),

  body('description')
    .optional()
    .isString().withMessage('Description must be a string'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    // Check if multiple files are uploaded
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Header image is required',
      });
    }

    next();
  },
];

export default frontendValidator;
