import { body, validationResult } from "express-validator";

const validateUser   = [
  body('firstName')
    .notEmpty().withMessage('First name is required')
    .isString().withMessage('First name must be a string'),

  body('lastName')
    .optional()
    .isString().withMessage('Last name must be a string'),

  
  body('email')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Must be a valid email format')
    .matches(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,3}$/).withMessage('Email must have a valid domain with 2 or 3 letter extension'),

  body('phoneNumber')
    .notEmpty().withMessage('Phone number is required')
    .isMobilePhone('en-IN').withMessage('Must be a valid Indian phone number'),

  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),

  // Final error-checking middleware
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }
    next();
  }
];

export default validateUser ;
