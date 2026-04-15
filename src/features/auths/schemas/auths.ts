import { z } from "zod";

//define constant
const MIN_NAME_LENGTH = 3;
const MIN_PASSWORD_LENGTH = 8;
const SPECAIL_CHARS = '!@#$%^&*(),.?":{}|';

// Define Error Message
const ERROR_MESSAGE = {
  name: `ชื่อต้องมีความยาวอย่างน้อย ${MIN_NAME_LENGTH}`,
  email: {
    format: "กรุณากรอกอีเมลให้ถูกต้อง",
    domain: `อีเมลต้องเป็น email, Hotmail, Outlook, Yahoo`,
  },
  password: {
    length: `รหัสผ่านต้องมีความยาวอย่างน้อย ${MIN_PASSWORD_LENGTH}`,
    uppercase: "รหัสผ่านต้องมีตัวอักษรพิมพ์ใหญ่อย่างน้อย 1 ตัว",
    lowercase: "รหัสผ่านต้องมีตัวอักษรพิมพ์เล็กอย่างน้อย 1 ตัว",
    number: "รหัสผ่านต้องมีตัวเลขอย่างน้อย 1 ตัว",
    special: `รหัสผ่านต้องมีอักษรพิเศษ ${SPECAIL_CHARS} อย่างน้อยหนึ่งตัว`,
  },
  confirmPassword: "รหัสผ่านไม่ตรงกัน",
};

//ลิสต์ อีเมล
const isValidDomain = ["gmail.com", "hotmail.com", "outlook.com", "yahoo.com"];

//ตรวจสอบอีเมล
const isValidEmailDomain = (email: string) => {
  email = email ? email.split("@")[1].toLocaleLowerCase() : "";
  return isValidDomain.includes(email);
};

//ตรวจสอบรหัสผ่าน
const passwordSchema = z
  .string()
  .min(MIN_PASSWORD_LENGTH, { message: ERROR_MESSAGE.password.length })
  .regex(/[A-Z]/, { message: ERROR_MESSAGE.password.uppercase })
  .regex(/[a-z]/, { message: ERROR_MESSAGE.password.lowercase })
  .regex(/[0-9]/, { message: ERROR_MESSAGE.password.number })
  .regex(new RegExp(`[${SPECAIL_CHARS}]`), {
    message: ERROR_MESSAGE.password.special,
  });

//main signup shema
export const signupSchema = z
  .object({
    name: z
      .string()
      .optional()
      .refine((name) => !name || name.length >= MIN_NAME_LENGTH, {
        message: ERROR_MESSAGE.name,
      }),
    email: z
      .string()
      .email({ message: ERROR_MESSAGE.email.format })
      .refine((email) => isValidEmailDomain(email), {
        message: ERROR_MESSAGE.email.domain,
      }),
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: ERROR_MESSAGE.confirmPassword,
    path: ["confirmPassword"],
  });

//main signin schema
export const signinSchema = z.object({
  email: z
    .string()
    .email({ message: ERROR_MESSAGE.email.format })
    .refine((email) => isValidEmailDomain(email), {
      message: ERROR_MESSAGE.email.domain,
    }),
  password: passwordSchema,
});

// main reset password schema
export const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: ERROR_MESSAGE.confirmPassword,
    path: ["confirmPassword"], // กำหนดให้ Error ไปแสดงที่ field confirmPassword
  });

// สำหรับทำ Type Inference (ถ้าใช้ TypeScript)
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;