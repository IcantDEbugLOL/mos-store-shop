//Define Constant

import { z } from "zod";

const MIN_TITLE_LENGTH = 3;
const MIN_DESC_LENGTH = 10;

const ERROR_MESSAGE = {
  title: `ชื่อต้องมีความยาวอย่างน้อย ${MIN_TITLE_LENGTH} ตัวอักษร`,
  desc: `รายละเอียดต้องมีความยาวอย่างน้อย ${MIN_DESC_LENGTH} ตัวอักษร`,
  categoryId: "กรุณาเลือกหมวดหมู่สินค้า",
  basePrice: "Base price must ba a positive number",
  price: "Price must ba a positive number",
  stock: "Stock must ba a positive number",
};

//Create product schema
export const ProductSchema = z.object({
  title: z.string().min(MIN_TITLE_LENGTH, { message: ERROR_MESSAGE.title }),
  description: z.string().min(MIN_DESC_LENGTH, { message: ERROR_MESSAGE.desc }),
  categoryId: z.string().min(1,{ message: ERROR_MESSAGE.categoryId }),
  cost: z.coerce.number().nonnegative().optional(),
  basePrice:z.coerce.number().positive({message:ERROR_MESSAGE.basePrice}),
  price:z.coerce.number().positive({message:ERROR_MESSAGE.price}),
  stock:z.coerce.number().positive({message:ERROR_MESSAGE.stock}),
});
