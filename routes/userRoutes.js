const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { body } = require('express-validator');

// Validation rules for user creation and update
const userValidationRules = [
    body('name').notEmpty().withMessage('Name is required').isString(),
    body('email').isEmail().withMessage('Must be a valid email address')
];

// GET all users
router.get('/', userController.getAllUsers);

// GET user by ID
router.get('/:id', userController.getUserById);

// POST - Create a new user
router.post('/', userValidationRules, userController.createUser);

// PUT - Update user by ID
router.put('/:id', userValidationRules, userController.updateUser);

// DELETE - Delete user by ID
router.delete('/:id', userController.deleteUser);

module.exports = router;