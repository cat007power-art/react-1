// import * as Joi from "joi";
//
// export const carValidator = Joi.object({
//     brand: Joi.string().pattern(new RegExp('^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$'))
//         .messages({'string.pattern.base': 'Your brand value didnt match pattern'}),
//     price: Joi.number().min(0).max(1000000).messages({
//
//         "number.min": "min price is 0",
//         "number.max": "max price is 1 000 000",
//     }),
//     year: Joi.number().min(1990). max(2024).messages({
//         "number.min": "min year is 1990",
//         "number.max": "max year is 2024",
//     }),
//
// })

import * as Joi from "joi";

export const carValidator = Joi.object({
    brand: Joi.string()
        .min(2)
        .max(20)
        .pattern(/^[a-zA-Zа-яА-ЯёЁіІїЇєЄҐґ]+$/)
        .required()
        .messages({
            "string.empty": "Brand is required",
            "string.min": "Brand must be at least 2 characters",
            "string.max": "Brand must be at most 20 characters",
            "string.pattern.base": "Brand must contain only letters",
        }),
    price: Joi.number()
        .min(1000)
        .max(1000000)
        .required()
        .messages({
            "number.base": "Price must be a number",
            "number.min": "Min price is 1000",
            "number.max": "Max price is 1 000 000",
        }),
    year: Joi.number()
        .min(1990)
        .max(2024)
        .required()
        .messages({
            "number.base": "Year must be a number",
            "number.min": "Min year is 1990",
            "number.max": "Max year is 2024",
        }),
});
