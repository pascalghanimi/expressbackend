const Joi = require("joi");

const validatePost = Joi.object({
  content: Joi.string()
    .trim()
    .min(1)
    .max(1000)
    .required()
    .messages({ "*": "Content must be between 1 and 1000 characters" }),
});

module.exports = { validatePost };
