const router = require('express').Router();
const { body, validationResult } = require('express-validator');
const ctrl = require('../controllers/contactController');

const validate = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('message').optional().trim(),
];

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(422).json({ errors: errors.array() });
  next();
};

router.post('/',     validate, handleValidation, ctrl.submitContact);
router.get('/',      ctrl.getContacts);        // admin
router.patch('/:id', ctrl.updateStatus);       // admin

module.exports = router;
