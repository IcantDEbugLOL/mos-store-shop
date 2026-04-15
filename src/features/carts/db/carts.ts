import { redirect } from "next/navigation";
import { cacheLife, cacheTag } from "next/cache";
import { getCartTag, revalidateCartCache } from "./cache";
import { db } from "@/lib/db";
import { authCheck } from "@/features/auths/db/auths";
import { canUpdateCart } from "../permission/carts";

interface AddToCartInput {
  productId: string;
  count: number;
}

interface UpdateCartInput {
  cartItemId: string;
  newCount: number;
}
export const getUserCart = async (userId: string | null) => {
  "use cache";

  if (!userId) {
    redirect("/auth/signin");
  }

  cacheLife("hours");
  cacheTag(getCartTag(userId));
  try {
    const cart = await db.cart.findFirst({
      where: {
        orderedById: userId,
      },
      include: {
        products: {
          include: {
            product: {
              include: {
                images: true,
                category: true,
              },
            },
          },
        },
      },
    });

    if (!cart) {
      return null;
    }

    const cartWithDetail = {
      ...cart,
      items: cart.products.map((item) => {
        const mainImage = item.product.images.find((image) => image.isMain);

        return {
          id: item.id,
          count: item.count,
          price: item.price,
          product: {
            ...item.product,
            mainImage: mainImage ?? null,
            lowStock: 5,
            sku: item.product.id.substring(0, 8).toUpperCase(),
          },
        };
      }),
      itemCount: cart.products.reduce((total, item) => total + item.count, 0),
    };

    return cartWithDetail;
  } catch (error) {
    console.error("Error getting user cart: ", error);
    return null;
  }
};

export const getCartItemCount = async (userId: string | null) => {
  "use cache";

  if (!userId) {
    redirect("/auth/signin");
  }

  cacheLife("hours");
  cacheTag(getCartTag(userId));

  try {
    const cart = await db.cart.findFirst({
      where: {
        orderedById: userId,
      },
      include: {
        products: true,
      },
    });

    if (!cart) return 0;

    return cart.products.reduce((total, item) => total + item.count, 0);
  } catch (error) {
    console.error("Error getting cart item count: ", error);
    return 0;
  }
};

const recalculateCartTotal = async (cartId: string) => {
  const cartIrems = await db.cartItem.findMany({
    where: { cartId },
  });

  const CartTotal = cartIrems.reduce(
    (total, item) => total + item.price * item.count,
    0,
  );

  await db.cart.update({
    where: { id: cartId },
    data: { CartTotal },
  });
};

export const addToCart = async (input: AddToCartInput) => {
  const user = await authCheck();
  if (!user || !canUpdateCart(user)) redirect("/auth/signin");

  try {
    const product = await db.product.findUnique({
      where: {
        id: input.productId,
        status: "Active",
      },
    });

    if (!product) {
      return {
        message: "Product not found",
      };
    }

    if (product.stock < input.count) {
      return {
        message: "Product out of stock",
      };
    }

    let cart = await db.cart.findFirst({
      where: {
        orderedById: user.id,
      },
    });

    if (!cart) {
      cart = await db.cart.create({
        data: {
          CartTotal: 0,
          orderedById: user.id,
        },
      });
    }

    const existingCartItem = await db.cartItem.findFirst({
      where: {
        cartId: cart.id,
        productId: input.productId,
      },
    });

    if (existingCartItem) {
      await db.cartItem.update({
        where: {
          id: existingCartItem.id,
        },
        data: {
          count: existingCartItem.count + input.count,
          price: (existingCartItem.count + input.count) * product.price,
        },
      });
    } else {
      await db.cartItem.create({
        data: {
          cartId: cart.id,
          productId: product.id,
          count: input.count,
          price: input.count * product.price,
        },
      });
    }

    await recalculateCartTotal(cart.id);
    revalidateCartCache(user.id);
  } catch (error) {
    console.error("Error adding to cart: ", error);
    return {
      messsage: "Failed to add to cart",
    };
  }
};

export const updateCartItem = async (input: UpdateCartInput) => {
  const user = await authCheck();
  if (!user || !canUpdateCart(user)) redirect("/auth/signin");

  try {
    if (input.newCount < 1) {
      return {
        message: "จำนวนสินค้าต้องมีอย่างน้อย 1 ชิ้น",
      };
    }

    const cartItem = await db.cartItem.findUnique({
      where: {
        id: input.cartItemId,
      },
      include: {
        cart: true,
        product: true,
      },
    });

    if (!cartItem || cartItem.cart.orderedById !== user.id) {
      return {
        message: "ไม่พบรายการสินค้า",
      };
    }

    if (cartItem.product.stock < input.newCount) {
      return {
        message: "จํานวนสินค้าไม่พอ",
      };
    }

    await db.cartItem.update({
      where: {
        id: input.cartItemId,
      },
      data: {
        count: input.newCount,
        price: input.newCount * cartItem.product.price,
      },
    });

    await recalculateCartTotal(cartItem.cart.id);
    revalidateCartCache(user.id);
  } catch (error) {
    console.error("Error updating cart item: ", error);
    return {
      message: "Failed to update cart item",
    };
  }
};

export const removeFromCart = async (cartItemId: string) => {
  const user = await authCheck();
  if (!user || !canUpdateCart(user)) {
    redirect("/auth/signin");
  }

  try {
    const cartItem = await db.cartItem.findUnique({
      where: { id: cartItemId },
      include: {
        cart: true,
      },
    });

    if (!cartItem || cartItem.cart.orderedById !== user.id) {
      return {
        message: "ไม่พบรายการสินค้า",
      };
    }

    await db.cartItem.delete({
      where: { id: cartItemId },
    });

    await recalculateCartTotal(cartItem.cart.id);
    revalidateCartCache(user.id);
  } catch (error) {
    console.error("Error removing from cart: ", error);
    return {
      message: "Failed to remove from cart",
    };
  }
};

export const clearCart = async () => {
  const user = await authCheck();
  if (!user || !canUpdateCart(user)) {
    redirect("/auth/signin");
  }

  try {
    const cart = await db.cart.findFirst({
      where: {
        orderedById: user.id,
      },
    });

    if (!cart) {
      return {
        message: "ไม่พบรายการสินค้า",
      };
    }

    await db.cartItem.deleteMany({
      where: {
        cartId: cart.id,
      },
    });

    await db.cart.update({
      where: {
        id: cart.id,
      },
      data: {
        CartTotal: 0,
      },
    });

    revalidateCartCache(user.id);
  } catch (error) {
    console.error("Error clearing cart: ", error);
    return {
      message: "Failed to clear cart",
    };
  }
};


