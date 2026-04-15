import { db } from "@/lib/db";
import {
  cacheLife,
  cacheTag,
} from "next/cache";
import { getCategoryGlobalTag, revalidateCategoryCache } from "./cache";
import { categorySchema } from "../schemas/categories";
import { authCheck } from "@/features/auths/db/auths";
import { canCrateCategory, canUpdateCategory } from "../permissions/categories";
import { redirect } from "next/navigation";
import { CategoryStatus } from "@prisma/client";

interface CreateCategoryInput {
  name: string;
}

interface UpdateCategoryInput {
  id: string;
  name: string;
}

export const getCategories = async () => {
  "use cache";

  cacheLife("days");
  cacheTag(getCategoryGlobalTag());

  try {
    return await db.category.findMany({
      orderBy: { createAt: "desc" },
      select: {
        id: true,
        name: true,
        status: true,
      },
    });
  } catch (error) {
    console.error("Error getting categories: ", error);
    return [];
  }
};

export const createCategory = async (input: CreateCategoryInput) => {
  const user = await authCheck();

  if (!user || !canCrateCategory(user)) {
    redirect("/");
  }

  try {
    const { success, data, error } = categorySchema.safeParse(input);

    if (!success) {
      return {
        message: "กรุณากรอกข้อมูลให้ถูกต้อง",
        error: error.flatten().fieldErrors,
      };
    }

    //Check category already exists from database
    const category = await db.category.findFirst({
      where: {
        name: data.name,
      },
    });

    if (category) {
      return {
        message: "หมวดหมู่นี้มีอยู่แล้ว",
      };
    }

    const newCategory = await db.category.create({
      data: {
        name: data.name,
      },
    });

    revalidateCategoryCache(newCategory.id);
  } catch (error) {
    console.error("Error creating category: ", error);
    return {
      message: "เกิดข้อผิดพลาดในการสร้างหมวดหมู่",
    };
  }
};

export const updateCategory = async (input: UpdateCategoryInput) => {
  const user = await authCheck();

  if (!user || !canUpdateCategory(user)) {
    redirect("/");
  }

  try {
    const { success, data, error } = categorySchema.safeParse(input);

    if (!success) {
      return {
        message: "กรุณากรอกข้อมูลให้ถูกต้อง",
        error: error.flatten().fieldErrors,
      };
    }

    //Check category already exists from database
    const existingCategory = await db.category.findUnique({
      where: {
        id: input.id,
      },
    });

    if (!existingCategory) {
      return {
        message: "Category not found",
      };
    }

    //Check if another category has the same name
    const sameNameCategory = await db.category.findFirst({
      where: {
        name: data.name,
        id: {
          not: input.id,
        },
      },
    });

    if (sameNameCategory) {
      return {
        message: "หมวดหมู่นี้มีอยู่แล้ว",
      };
    }

    const updatedCategory = await db.category.update({
      where: {
        id: input.id,
      },
      data: {
        name: data.name,
      },
    });

    revalidateCategoryCache(updatedCategory.id);
  } catch (error) {
    console.error("Error updating category: ", error);
    return {
      message: "เกิดข้อผิดพลาดในการอัปเดตหมวดหมู่",
    };
  }
};

export const changeCategoryStatus = async (
  id: string,
  status: CategoryStatus
) => {
  const user = await authCheck();

  if (!user || !canUpdateCategory(user)) {
    redirect("/");
  }

  try {
    //Check category already exists from database

    const existingCategory = await db.category.findUnique({
      where: {
        id: id,
      },
    });

    if (!existingCategory) {
      return {
        message: "Category not found",
      };
    }

    //Check Status

    if (existingCategory.status === status) {
      return {
        message: `Category is already ${status.toLowerCase()}`,
      };
    }

    //Update status
    const updateCategory = await db.category.update({
      where: {
        id: id,
      },
      data: {
        status: status,
      },
    });

    revalidateCategoryCache(updateCategory.id);

  } catch (error) {
    console.error("Error changing category status: ", error);
    return {
      message: "เกิดข้อผิดพลาดในการเปลี่ยนสถานะหมวดหมู่",
    };
  }
};


export const removeCategory = async (id: string) => {
  return await changeCategoryStatus(id, "Inactive");
}

export const reStoreCategory = async (id: string) => {
  return await changeCategoryStatus(id, "Active");
}