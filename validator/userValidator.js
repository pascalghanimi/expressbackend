const Joi = require("joi");

const registerValidation = Joi.object({
  email: Joi.string()
    .email()
    .trim()
    .lowercase()
    .required()
    .min(5)
    .max(255)
    .messages({ "*": "Email needs to be between 5 and 255 characters" }),
  username: Joi.string()
    .min(3)
    .max(60)
    .required()
    .messages({ "*": "Username must be between 3 and 60 characters" }),
  password: Joi.string()
    .min(6)
    .max(255)
    .required()
    .messages({ "*": "Password must be between 6 and 255 characters" }),
});

const loginValidation = Joi.object({
  email: Joi.string()
    .email()
    .trim()
    .lowercase()
    .required()
    .min(5)
    .max(255)
    .messages({ "*": "Email needs to be between 5 and 255 characters" }),
  password: Joi.string()
    .min(6)
    .max(255)
    .required()
    .messages({ "*": "Password must be between 6 and 255 characters" }),
});

module.exports = { registerValidation, loginValidation };
