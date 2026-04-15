"use server";

import { InitialFormState } from "@/types/action";
import {
  createCategory,
  removeCategory,
  reStoreCategory,
  updateCategory,
} from "../db/categories";

export const categoryAction = async (
  _prevState: InitialFormState,
  formData: FormData
) => {
  const rowData = {
    id: formData.get("category-id") as string,
    name: formData.get("category-name") as string,
  };

  const result = rowData.id
    ? await updateCategory(rowData)
    : await createCategory(rowData);

  return result && result.message
    ? { success: false, message: result.message, errors: result.error }
    : {
        success: true,
        message: rowData.id ? "Updated Success" : "Created success",
      };
};

export const deleteCategoryAction = async (
  _prevState: InitialFormState,
  formData: FormData
) => {
  const id = formData.get("category-id") as string;
  const result = await removeCategory(id);

  return result && result.message
    ? { success: false, message: result.message }
    : { success: true, message: "Deleted Success" };
};

export const restoreCategoryAction = async (
  _prevState: InitialFormState,
  formData: FormData
) => {
  const id = formData.get("category-id") as string;
  const result = await reStoreCategory(id);

  return result && result.message
    ? { success: false, message: result.message }
    : { success: true, message: "Resorted Success" };
};
