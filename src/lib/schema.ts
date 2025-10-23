import { z } from "zod";

export const GenerateIdSchema = z.object({
  float: z.coerce.number({
    required_error: "A float number is required.",
    invalid_type_error: "Input must be a valid number.",
  }),
});

export const LookupIdSchema = z.object({
  float: z.coerce.number({
    required_error: "A float number is required.",
    invalid_type_error: "Input must be a valid number.",
  }),
});

export const VerifyIdSchema = z.object({
  float: z.coerce.number({
    required_error: "A float number is required.",
    invalid_type_error: "Input must be a valid number.",
  }),
  id: z.string().min(1, { message: "ID is required." }),
});
