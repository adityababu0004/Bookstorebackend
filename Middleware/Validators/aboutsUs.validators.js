import { body, validationResult } from 'express-validator';

 
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};


export const bookCategoryValidator = [
  body('mainTitle')
    .notEmpty().withMessage('Main title is required')
    .isString().withMessage('Main title must be a string'),

  body('mainDescription')
    .notEmpty().withMessage('Main description is required')
    .isString().withMessage('Main description must be a string'),

  body('subItems')
    .isArray({ min: 1 }).withMessage('subItems must be a non-empty array'),

  body('subItems.*.subTitle')
    .notEmpty().withMessage('Each subItem must have a subTitle')
    .isString().withMessage('subTitle must be a string'),

  body('subItems.*.subDescription')
    .notEmpty().withMessage('Each subItem must have a subDescription')
    .isString().withMessage('subDescription must be a string'),

  handleValidation,
];


 export const serviceValidator = [
  body('title')
    .notEmpty().withMessage('Title is required')
    .isString().withMessage('Title must be a string'),

  body('description')
    .notEmpty().withMessage('Description is required')
    .isString().withMessage('Description must be a string'),

  body('subItems')
    .isArray({ min: 1 }).withMessage('subItems must be a non-empty array'),

  body('subItems.*.subTitle')
    .notEmpty().withMessage('Each subItem must have a subTitle')
    .isString().withMessage('subTitle must be a string'),

  body('subItems.*.subDescription')
    .notEmpty().withMessage('Each subItem must have a subDescription')
    .isString().withMessage('subDescription must be a string'),

  body('subItems.*.icon')
    .notEmpty().withMessage('Each subItem must have an icon')
    .isString().withMessage('Icon must be a string'),

  handleValidation,
];
 
export const statValidator = [
  body('number')
    .notEmpty().withMessage('Number is required')
    .isNumeric().withMessage('Number must be a numeric value'),
  body('label')
    .notEmpty().withMessage('Label is required')
    .isString().withMessage('Label must be a string'),
  handleValidation,
];
export const aboutHeadingValidator = [
  body('heading')
    .notEmpty().withMessage('Heading is required')
    .isString().withMessage('Heading must be a string'),
  body('title')
    .notEmpty().withMessage('Title is required')
    .isString().withMessage('Title must be a string'),
  body('description')
    .notEmpty().withMessage('Description is required')
    .isString().withMessage('Description must be a string'),
  handleValidation,
];
export const aboutStoryValidator = [
  
  body('title')
    .notEmpty().withMessage('Title is required')
    .isString().withMessage('Title must be a string'),

  body('content')
    .notEmpty().withMessage('Content is required')
    .isString().withMessage('Content must be a string'),

  handleValidation,
];
export const readingBenefitValidator = [
  body('mainHeading')
    .notEmpty().withMessage('Main heading is required')
    .isString().withMessage('Main heading must be a string'),

  body('mainDescription')
    .notEmpty().withMessage('Main description is required')
    .isString().withMessage('Main description must be a string'),

  body('subBenefits')
    .isArray({ min: 1 }).withMessage('subBenefits must be a non-empty array'),

  body('subBenefits.*.subHeading')
    .notEmpty().withMessage('Each subBenefit must have a subHeading')
    .isString().withMessage('subHeading must be a string'),

  body('subBenefits.*.subDescription')
    .notEmpty().withMessage('Each subBenefit must have a subDescription')
    .isString().withMessage('subDescription must be a string'),

  handleValidation,
];