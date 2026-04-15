import { db } from "@/lib/db";
import { cacheLife, cacheTag } from "next/cache";
import {
  getProductGlobalTag,
  getProductIdTag,
  revalidateProductCache,
} from "./cache";
import { ProductSchema } from "../schemas/products";
import { authCheck } from "@/features/auths/db/auths";
import { canCreateProduct, canUpdateProduct } from "../permissions/products";
import { redirect } from "next/navigation";
import { revalidateCategoryCache } from "@/features/categories/db/cache";
import { deletedFromImageKit } from "@/lib/imageKit";
import { ProductStatus } from "@prisma/client";

interface CreateProductInput {
  title: string;
  description: string;
  categoryId: string;
  cost: number;
  basePrice: number;
  price: number;
  stock: number;
  mainImageIndex: number;
  images: Array<{ url: string; fileId: string }>;
}

export const getProducts = async (page: number = 1, limit: number = 2) => {
  "use cache";

  cacheLife("hours");
  cacheTag(getProductGlobalTag());

  const skip = (page - 1) * limit;
  

  try {
    const [products, totalCount] = await Promise.all([
      await db.product.findMany({
        skip: skip,
        take: limit,
        orderBy: {
          createAt: "desc",
        },
        include: {
          category: {
            select: {
              id: true,
              name: true,
              status: true,
            },
          },
          images: true,
        },
      }),
      db.product.count()
    ]);

    return {
      products: products.map((product) => {
        const mainImage = product.images.find((image) => image.isMain);
        return {
          ...product,
          lowStock: 5,
          sku: product.id.substring(0, 8).toUpperCase(),
          mainImage: mainImage || null,
        };
      }),
      totalCount,
    };
  } catch (error) {
    console.error("Error getting products: ", error);
    return { product: [], totalCount: 0 };
  }
};

export const getProductById = async (id: string) => {
  "use cache";

  cacheLife("hours");
  cacheTag(getProductIdTag(id));

  try {
    const product = await db.product.findFirst({
      where: { id },
      include: {
        category: {
          select: {
            id: true,
            name: true,
            status: true,
          },
        },
        images: true,
      },
    });

    if (!product) {
      return null;
    }

    //หารูปภาพหลักของสินค้า
    const mainImage = product.images.find((image) => image.isMain);
    //หา index ของรูปภาพแล้ว
    const mainImageIndex = mainImage
      ? product.images.findIndex((image) => image.isMain)
      : 0;

    return {
      ...product,
      lowStock: 5,
      sku: product.id.substring(0, 8).toUpperCase(),
      mainImage: mainImage || null,
      mainImageIndex,
    };
  } catch (error) {
    console.error("Error getting product by id: ", error);
    return null;
  }
};

export const getFeaturedProducts = async () => {
  "use cache";

  cacheLife("hours");
  cacheTag(getProductGlobalTag());

  try {
    const product = await db.product.findMany({
      take: 8,
      where: {
        status: "Active",
      },
      orderBy: {
        sold: "desc",
      },
      include: {
        category: {
          select: {
            id: true,
            name: true,
            status: true,
          },
        },
        images: true,
      },
    });

    return product.map((product) => {
      const mainImage = product.images.find((image) => image.isMain);

      return {
        ...product,
        lowStock: 5,
        sku: product.id.substring(0, 8).toUpperCase(),
        mainImage: mainImage || null,
      };
    });
  } catch (error) {
    console.error("Error getting featured products: ", error);
    return [];
  }
};

export const createProduct = async (input: CreateProductInput) => {
  const user = await authCheck();

  if (!user || !canCreateProduct(user)) {
    redirect("/");
  }

  try {
    const { success, data, error } = ProductSchema.safeParse(input);

    if (!success) {
      return {
        message: "กรุณากรอกข้อมูลให้ถูกต้อง",
        error: error.flatten().fieldErrors,
      };
    }

    //Check category already exists from database
    const category = await db.category.findUnique({
      where: {
        id: data.categoryId,
        status: "Active",
      },
    });

    if (!category) {
      return {
        message: "Selected category not found at inactive",
      };
    }

    //Create product
    const Newproduct = await db.$transaction(async (prisma) => {
      const product = await prisma.product.create({
        data: {
          title: data.title,
          description: data.description,
          categoryId: data.categoryId,
          cost: data.cost,
          basePrice: data.basePrice,
          price: data.price,
          stock: data.stock,
        },
      });

      if (input.images && input.images.length > 0) {
        await Promise.all(
          input.images.map((image, index) => {
            return prisma.productImage.create({
              data: {
                url: image.url,
                fileId: image.fileId,
                isMain: input.mainImageIndex === index,
                productId: product.id,
              },
            });
          }),
        );
      }

      return product;
    });

    revalidateCategoryCache(Newproduct.id);
  } catch (error) {
    console.error("Error creating product: ", error);
    return {
      message: "Somting went wrong. Please try again later.",
    };
  }
};

// export const updateProduct = async (
//   input: CreateProductInput & {
//     id: string;
//     deletedImagesIds: string[];
//   }
// ) => {

//   const user = await authCheck();
//   if(!user || !updateProduct(user)){
//     redirect("/")
//   }
//   try {
//     const { success, data, error } = ProductSchema.safeParse(input);

//     if (!success) {
//       return {
//         message: "Please enter valid product information",
//         error: error.flatten().fieldErrors,
//       };
//     }

//     const existingProduct = await db.product.findUnique({
//       where: { id: input.id },
//       include: { images: true },
//     });

//     if (!existingProduct) {
//       return {
//         message: "Product not found",
//       };
//     }

//     const category = await db.category.findUnique({
//       where: {
//         id: data.categoryId,
//         status: "Active",
//       },
//     });

//     if (!category) {
//       return {
//         message: "Selected category not found or inactive",
//       };
//     }

//     if (input.deletedImagesIds && input.deletedImagesIds.length > 0) {
//       for (const deleteImageId of input.deletedImagesIds) {
//         const imageToDelete = existingProduct.images.find(
//           (image) => image.id === deleteImageId
//         );

//         if (imageToDelete) {
//           await deletedFromImageKit(imageToDelete.fileId);
//         }
//       }
//     }

//     const updateProduct = await db.$transaction(async (prisma) => {
//       //อัปเดตข้อมูลสินค้า
//       const product = await prisma.product.update({
//         where: { id: input.id },
//         data: {
//           title: data.title,
//           description: data.description,
//           categoryId: data.categoryId,
//           cost: data.cost,
//           basePrice: data.basePrice,
//           price: data.price,
//           stock: data.stock,
//         },
//       });

//       //ลบรูปภาพที่ถูกเลือกให้ลบจากฐานข้อมูล
//       if (input.deletedImagesIds && input.deletedImagesIds.length > 0) {
//         await prisma.productImage.deleteMany({
//           where: {
//             id: {
//               in: input.deletedImagesIds,
//             },
//             productId: product.id,
//           },
//         });
//       }

//       //เซ็ต ismain ให้เป็น false ทั้งหมด
//       await prisma.productImage.updateMany({
//         where: {
//           productId: product.id,
//         },
//         data: {
//           isMain: false,
//         },
//       });

//       //เพิ่มรูปภาพไหม่
//       if (input.images && input.images.length > 0) {
//         await Promise.all(
//           input.images.map((image) => {
//             return prisma.productImage.create({
//               data: {
//                 url: image.url,
//                 fileId: image.fileId,
//                 isMain: false,
//                 productId: product.id,
//               },
//             });
//           })
//         );
//       }

//       //ค้นหารูปทั้งหมดและตั้งค่าภาพหลัก
//       const allImages = await prisma.productImage.findMany({
//         where: {
//           productId: product.id,
//         },
//         orderBy: {
//           createAt: "asc",
//         },
//       });

//       if(allImages.length > 0){
//         const validIndex = Math.min(input.mainImageIndex, allImages.length - 1);
//         if(validIndex >= 0){
//           await prisma.productImage.update({
//             where: {
//               id: allImages[validIndex].id,
//             },
//             data: {
//               isMain: true,
//             },
//           });
//         }
//       }

//       return product
//     });

//     revalidateProductCache(updateProduct.id);
//   } catch (error) {
//     console.error("Error updating product: ", error);
//     return {
//       message: "Something went wrong. Please try again later.",
//     };
//   }
// };

export const updateProduct = async (
  input: CreateProductInput & {
    id: string;
    deletedImagesIds: string[];
  },
) => {
  const user = await authCheck();

  // ✅ FIX: เอา recursive + type error ออก
  if (!user) {
    redirect("/");
  }

  // 🔒 (optional แต่แนะนำ) เช็ค role
  if (!user || user.role !== "Admin") {
    redirect("/");
  }

  try {
    const { success, data, error } = ProductSchema.safeParse(input);

    if (!success) {
      return {
        message: "Please enter valid product information",
        error: error.flatten().fieldErrors,
      };
    }

    const existingProduct = await db.product.findUnique({
      where: { id: input.id },
      include: { images: true },
    });

    if (!existingProduct) {
      return {
        message: "Product not found",
      };
    }

    const category = await db.category.findUnique({
      where: {
        id: data.categoryId,
        status: "Active",
      },
    });

    if (!category) {
      return {
        message: "Selected category not found or inactive",
      };
    }

    if (input.deletedImagesIds && input.deletedImagesIds.length > 0) {
      for (const deleteImageId of input.deletedImagesIds) {
        const imageToDelete = existingProduct.images.find(
          (image) => image.id === deleteImageId,
        );

        if (imageToDelete) {
          await deletedFromImageKit(imageToDelete.fileId);
        }
      }
    }

    const updatedProduct = await db.$transaction(async (prisma) => {
      const product = await prisma.product.update({
        where: { id: input.id },
        data: {
          title: data.title,
          description: data.description,
          categoryId: data.categoryId,
          cost: data.cost,
          basePrice: data.basePrice,
          price: data.price,
          stock: data.stock,
        },
      });

      if (input.deletedImagesIds && input.deletedImagesIds.length > 0) {
        await prisma.productImage.deleteMany({
          where: {
            id: {
              in: input.deletedImagesIds,
            },
            productId: product.id,
          },
        });
      }

      await prisma.productImage.updateMany({
        where: {
          productId: product.id,
        },
        data: {
          isMain: false,
        },
      });

      if (input.images && input.images.length > 0) {
        await Promise.all(
          input.images.map((image) => {
            return prisma.productImage.create({
              data: {
                url: image.url,
                fileId: image.fileId,
                isMain: false,
                productId: product.id,
              },
            });
          }),
        );
      }

      const allImages = await prisma.productImage.findMany({
        where: {
          productId: product.id,
        },
        orderBy: {
          createAt: "asc",
        },
      });

      if (allImages.length > 0) {
        const validIndex = Math.min(input.mainImageIndex, allImages.length - 1);

        if (validIndex >= 0) {
          await prisma.productImage.update({
            where: {
              id: allImages[validIndex].id,
            },
            data: {
              isMain: true,
            },
          });
        }
      }

      return product;
    });

    revalidateProductCache(updatedProduct.id);
  } catch (error) {
    console.error("Error updating product: ", error);
    return {
      message: "Something went wrong. Please try again later.",
    };
  }
};

export const changeProductStatus = async (
  id: string,
  status: ProductStatus,
) => {
  const user = await authCheck();
  if (!user || !canUpdateProduct(user)) {
    redirect("/");
  }

  try {
    const product = await db.product.findUnique({
      where: { id },
    });

    if (!product) {
      return {
        message: "Product not found",
      };
    }

    if (product.status === status) {
      return {
        message: "Product already has the same status",
      };
    }

    const updatedProduct = await db.product.update({
      where: { id },
      data: {
        status,
      },
    });

    revalidateProductCache(updatedProduct.id);
  } catch (error) {
    console.error("Error changing product status: ", error);
    return {
      message: "Something went wrong. Please try again later.",
    };
  }
};
