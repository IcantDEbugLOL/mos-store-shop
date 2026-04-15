import z from "zod";

// Define Constant
const MIN_NAME_LENGTH = 3;

// Define Error Message
const ERROR_MESSAGE = {
    name: `ชื่อต้องมีความยาวอย่างน้อย ${MIN_NAME_LENGTH}`,
};

// Schema
export const categorySchema = z.object({
    name: z
        .string()
        .min(MIN_NAME_LENGTH, { message: ERROR_MESSAGE.name }),
});