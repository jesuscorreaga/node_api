const { body } = require('express-validator');
const registerValidator = [
  body('nombre')
    .notEmpty()
    .withMessage('Nombre requerido.'),
  body('appelido')
    .notEmpty()
    .withMessage('Apellido requerido.'),
  body('correo')
    .isEmail()
    .withMessage('Correo requerido.'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Contraseña minima 6 caracteres.')
];

module.exports = {
  registerValidator
};