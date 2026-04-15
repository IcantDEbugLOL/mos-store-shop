"use server";

import { InitialFormState } from "@/types/action";
import { changeProductStatus, createProduct, updateProduct } from "../db/products";
import { uploadToImageKit } from "@/lib/imageKit";

export const productACtion = async (
  _prevState: InitialFormState,
  formData: FormData
) => {
  const rowData = {
    id: formData.get("product-id") as string,
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    categoryId: formData.get("category-id") as string,
    cost: formData.get("cost") as string,
    basePrice: formData.get("base-price") as string,
    price: formData.get("price") as string,
    stock: formData.get("stock") as string,
    images: formData.getAll("images") as File[],
    mainImageIndex: formData.get("main-image-index") as string,
    deletedImageIds: formData.get("deleted-image-ids") as string,
  };

  const processedData = {
    ...rowData,
    cost: rowData.cost ? parseFloat(rowData.cost) : 0,
    basePrice: rowData.basePrice ? parseFloat(rowData.basePrice) : 0,
    price: rowData.price ? parseFloat(rowData.price) : 0,
    stock: rowData.stock ? parseInt(rowData.stock) : 0,
    mainImageIndex: rowData.mainImageIndex
      ? parseInt(rowData.mainImageIndex)
      : 0,
    deletedImageIds: rowData.deletedImageIds
      ? JSON.parse(rowData.deletedImageIds) as string[]
      : [],
  };

  const uploadImages = [];

  for (const imageFile of processedData.images) {
    const uploadResult = await uploadToImageKit(imageFile, "product");
    if (uploadResult && !uploadResult.message) {
      uploadImages.push({
        url: uploadResult.url || "",
        fileId: uploadResult.fileId || "",
      });
    }
  }

  const result = processedData.id 
  ? await updateProduct({
    ...processedData,
    images: uploadImages,
    deletedImagesIds: [],
  }) 
  :  await createProduct({
    ...processedData,
    images: uploadImages,
  });

  return result && result.message
    ? {
        success: false,
        message: result.message,
        errors: result.error,
      }
    : {
        success: true,
        message: processedData.id ? "Updated Success" : "Created success",
      };
};

export const deleteProductAction = async (_prevState: InitialFormState, formData: FormData) => {
  const id = formData.get("product-id") as string;

  const result =await changeProductStatus(id, "Inactive");

    return result && result.message
    ? {
        success: false,
        message: result.message,
      }
    : {
        success: true,
        message: "Product deleted successfully",
      };
};

export const restoreProductAction = async (_prevState: InitialFormState, formData: FormData) => {
  const id = formData.get("product-id") as string;

  const result =await changeProductStatus(id, "Active");

    return result && result.message
    ? {
        success: false,
        message: result.message,
      }
    : {
        success: true,
        message: "Product restored successfully",
      };
};